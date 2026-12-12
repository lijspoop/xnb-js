import { BmFontReader } from './readers/BmFontReader.ts';
import { BooleanReader } from './readers/BooleanReader.ts';
import { CharReader } from './readers/CharReader.ts';
import { DoubleReader } from './readers/DoubleReader.ts';
import { EffectReader } from './readers/EffectReader.ts';
import { EnumReader } from './readers/EnumReader.ts';
import { Int32Reader } from './readers/Int32Reader.ts';
import { LightweightTexture2DReader } from './readers/LightweightTexture2DReader.ts';
import { PointReader } from './readers/PointReader.ts';
import { RectangleReader } from './readers/RectangleReader.ts';
import { SingleReader } from './readers/SingleReader.ts';
import { SpriteFontReader } from './readers/SpriteFontReader.ts';
import { StringReader } from './readers/StringReader.ts';
import { TBinReader } from './readers/TBinReader.ts';
import { Texture2DReader } from './readers/Texture2DReader.ts';
import { UInt32Reader } from './readers/UInt32Reader.ts';
import { Vector2Reader } from './readers/Vector2Reader.ts';
import { Vector3Reader } from './readers/Vector3Reader.ts';
import { Vector4Reader } from './readers/Vector4Reader.ts';
import { VideoReader } from './readers/VideoReader.ts';
import type { Texture2DContent } from './readers/Texture2DReader.ts';
import type { VideoContent } from './readers/VideoReader.ts';
import type { ReaderDefinitionBase, XnbContentObject } from '@lijspoop/xnb';

import { ArrayReader } from './readers/ArrayReader.ts';
import { DictionaryReader } from './readers/DictionaryReader.ts';
import { ListReader } from './readers/ListReader.ts';
import { NullableReader } from './readers/NullableReader.ts';
import { ReflectiveReader } from './readers/ReflectiveReader.ts';

/**
 * Типы стандартных ридеров, зарегистрированных в PluginRegistry.
 */
export type StandardReaders = {
	BmFont: ReaderDefinitionBase<XnbContentObject<string>>;
	Boolean: ReaderDefinitionBase<boolean>;
	Char: ReaderDefinitionBase<string>;
	Double: ReaderDefinitionBase<number>;
	Effect: ReaderDefinitionBase<XnbContentObject<ArrayBuffer | Uint8Array>>;
	Enum: ReaderDefinitionBase<number>;
	Int32: ReaderDefinitionBase<number>;
	Point: ReaderDefinitionBase<{ x: number; y: number }>;
	Rectangle: ReaderDefinitionBase<{
		x: number;
		y: number;
		width: number;
		height: number;
	}>;
	Single: ReaderDefinitionBase<number>;
	SpriteFont: ReaderDefinitionBase<{
		texture: Texture2DContent;
		glyphBounds: {
			x: number;
			y: number;
			width: number;
			height: number;
		}[];
		cropping: {
			x: number;
			y: number;
			width: number;
			height: number;
		}[];
		characterMap: string[];
		verticalLineSpacing: number;
		horizontalSpacing: number;
		kerning: {
			x: number;
			y: number;
			z: number;
		}[];
		defaultCharacter: string | null;
	}>;
	String: ReaderDefinitionBase<string>;
	TBin: ReaderDefinitionBase<XnbContentObject<Uint8Array>>;
	Texture2D: ReaderDefinitionBase<Texture2DContent>;
	UInt32: ReaderDefinitionBase<number>;
	Vector2: ReaderDefinitionBase<{ x: number; y: number }>;
	Vector3: ReaderDefinitionBase<{ x: number; y: number; z: number }>;
	Vector4: ReaderDefinitionBase<{ x: number; y: number; z: number; w: number }>;
	Video: ReaderDefinitionBase<VideoContent>;
};

/**
 * Типы стандартных generic-фабрик ридеров.
 */
export type StandardGenericReaders = {
	Array: <T>(
		elementReader: ReaderDefinitionBase<T>,
	) => ReaderDefinitionBase<T[]>;
	Dictionary: <K extends string | number | symbol, V>(
		keyReader: ReaderDefinitionBase<K>,
		valueReader: ReaderDefinitionBase<V>,
	) => ReaderDefinitionBase<Record<K, V>>;
	List: <T>(
		elementReader: ReaderDefinitionBase<T>,
	) => ReaderDefinitionBase<T[]>;
	Nullable: <T>(
		inner: ReaderDefinitionBase<T>,
	) => ReaderDefinitionBase<T | null>;
	Reflective: <T>(
		inner: ReaderDefinitionBase<T>,
	) => ReaderDefinitionBase<T>;
};

export const readers: StandardReaders = {
	'BmFont': BmFontReader,
	'Boolean': BooleanReader,
	'Char': CharReader,
	'Double': DoubleReader,
	'Effect': EffectReader,
	'Enum': EnumReader,
	'Int32': Int32Reader,
	'Point': PointReader,
	'Rectangle': RectangleReader,
	'Single': SingleReader,
	'SpriteFont': SpriteFontReader,
	'String': StringReader,
	'TBin': TBinReader,
	'Texture2D': Texture2DReader,
	'UInt32': UInt32Reader,
	'Vector2': Vector2Reader,
	'Vector3': Vector3Reader,
	'Vector4': Vector4Reader,
	'Video': VideoReader,
};

export const genericReaders: StandardGenericReaders = {
	'Array': ArrayReader,
	'Dictionary': DictionaryReader,
	'List': ListReader,
	'Nullable': NullableReader,
	'Reflective': ReflectiveReader,
};

export {
	ArrayReader,
	BmFontReader,
	BooleanReader,
	CharReader,
	DictionaryReader,
	DoubleReader,
	EffectReader,
	EnumReader,
	Int32Reader,
	LightweightTexture2DReader,
	ListReader,
	NullableReader,
	PointReader,
	RectangleReader,
	ReflectiveReader,
	SingleReader,
	SpriteFontReader,
	StringReader,
	TBinReader,
	Texture2DReader,
	UInt32Reader,
	Vector2Reader,
	Vector3Reader,
	Vector4Reader,
	VideoReader,
};

const standardPlugin: {
	readers: StandardReaders;
	genericReaders: StandardGenericReaders;
} = { readers, genericReaders };

export default standardPlugin;
