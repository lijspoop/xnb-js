import { XnbError } from '@lijspoop/xnb-utils';
import type { BufferReader, BufferWriter } from './index.ts';
import type {
	GenericReaderFactory,
	PluginRegistry,
	ReaderDefinitionBase,
	RegisteredGenericReaders,
	RegisteredReaders,
} from './PluginRegistry.ts';
import { getGlobalRegistry } from './PluginRegistry.ts';

export interface ReaderEntry {
	fullType: string;
	definition: ReaderDefinitionBase;
}

export class ReaderResolver {
	readonly entries: ReaderEntry[];
	private registry: PluginRegistry;

	constructor(entries: ReaderEntry[], registry?: PluginRegistry) {
		this.entries = entries;
		this.registry = registry ?? getGlobalRegistry();
	}

	/** Найти индекс ридера по полному имени. */
	getIndex(fullType: string): number | undefined {
		const idx = this.entries.findIndex((e) => e.fullType === fullType);
		return idx >= 0 ? idx : undefined;
	}

	/** Асинхронное чтение (поддерживает Promise). */
	// deno-lint-ignore require-await -- async-обёртка для единого API с sync-версией
	async readAsync<T>(buffer: BufferReader): Promise<T> {
		const index = buffer.read7BitNumber() - 1;
		const entry = this.entries[index];
		if (!entry) throw new XnbError(`Invalid reader index ${index}`);
		return entry.definition.read(buffer, this) as T;
	}

	/** Синхронное чтение – выбрасывает ошибку, если ридер асинхронный. */
	readSync<T>(buffer: BufferReader): T {
		const index = buffer.read7BitNumber() - 1;
		const entry = this.entries[index];
		if (!entry) throw new XnbError(`Invalid reader index ${index}`);
		const result = entry.definition.read(buffer, this);
		if (result instanceof Promise) {
			throw new XnbError(
				`Async reader "${entry.fullType}" cannot be used in sync mode`,
			);
		}
		return result as T;
	}

	/** Синхронный метод для обратной совместимости внутри некоторых ридеров */
	read<T>(buffer: BufferReader): T {
		return this.readSync<T>(buffer);
	}

	/** Запись контента (основной ридер – первый в списке). */
	write(buffer: BufferWriter, content: unknown): void {
		this.entries[0].definition.write(buffer, content, this);
	}

	writeReaderIndex(buffer: BufferWriter, fullType: string): void {
		const index = this.getIndex(fullType);
		if (index === undefined) {
			throw new XnbError(`Reader index not found for type "${fullType}"`);
		}
		buffer.write7BitNumber(index + 1);
	}

	/**
	 * Получает зарегистрированный обычный ридер по его имени.
	 *
	 * @typeParam K Имя зарегистрированного обычного ридера.
	 * @param name Имя ридера.
	 * @returns Определение соответствующего ридера.
	 * @throws {XnbError} Если ридер не найден в реестре.
	 *
	 * @example
	 * ```ts
	 * const int32Reader = resolver.getReader("Int32");
	 * const stringReader = resolver.getReader("String");
	 * ```
	 */
	getReader<K extends keyof RegisteredReaders>(name: K): RegisteredReaders[K];

	/**
	 * Получает фабрику зарегистрированного generic-ридера по её имени.
	 *
	 * Полученную фабрику необходимо вызвать с определениями ридеров,
	 * которые требуются для создания generic-ридера.
	 *
	 * @typeParam K Имя зарегистрированного generic-ридера.
	 * @param name Имя generic-ридера.
	 * @returns Фабрика соответствующего generic-ридера.
	 * @throws {XnbError} Если фабрика не найдена в реестре.
	 *
	 * @example
	 * Создание ридера массива значений Int32:
	 * ```ts
	 * const int32Reader = resolver.getReader("Int32");
	 * const arrayInt32Reader = resolver.getReader("Array")(int32Reader);
	 * ```
	 *
	 * @example
	 * Создание ридера массива значений String:
	 * ```ts
	 * const stringReader = resolver.getReader("String");
	 * const arrayStringReader = resolver.getReader("Array")(stringReader);
	 * ```
	 */
	getReader<K extends keyof RegisteredGenericReaders>(
		name: K,
	): RegisteredGenericReaders[K];

	/**
	 * Получает ридер или фабрику по полному либо упрощённому имени типа.
	 *
	 * Поддерживает выражения generic-типов, например Nullable<Char>.
	 *
	 * @param name Полное или упрощённое имя типа.
	 * @returns Определение ридера или фабрика generic-ридера.
	 * @throws {XnbError} Если ридер или фабрика не найдены в реестре.
	 */
	getReader(name: string): ReaderDefinitionBase | GenericReaderFactory;

	getReader(name: string): ReaderDefinitionBase | GenericReaderFactory {
		const def = this.registry.resolveReader(name);
		if (def) return def;

		const genericFactory = this.registry.getGenericFactory(name);
		if (genericFactory) return genericFactory;

		throw new XnbError(`Reader "${name}" not found in registry`);
	}
}

export default ReaderResolver;
