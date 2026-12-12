import type { BufferReader, ReaderDefinitionBase, ReaderResolver } from '@lijspoop/xnb';

export const BitmapFontContentReader: ReaderDefinitionBase = {
	type: 'BitmapFontContent',
	isValueType: false,
	fullTypes: ['game.font.BitmapFontContentReader'],

	read(buffer: BufferReader, resolver: ReaderResolver) {
		const stringReader = resolver.getReader('String');
		const int32Reader = resolver.getReader('Int32');
		const booleanReader = resolver.getReader('Boolean');

		const name = stringReader.read(buffer, resolver);
		const filename = stringReader.read(buffer, resolver);
		const baseVal = int32Reader.read(buffer, resolver);
		const fixedWidth = int32Reader.read(buffer, resolver);
		const lineHeight = int32Reader.read(buffer, resolver);
		const uiHeight = int32Reader.read(buffer, resolver);
		const wordBreak = booleanReader.read(buffer, resolver);
		const hasFixedWidth = booleanReader.read(buffer, resolver);

		const charCount = int32Reader.read(buffer, resolver);
		const chardatas = [];
		for (let i = 0; i < charCount; i++) {
			chardatas.push({
				base: int32Reader.read(buffer, resolver),
				code: int32Reader.read(buffer, resolver),
				halfwidth: booleanReader.read(buffer, resolver),
				advanceX: int32Reader.read(buffer, resolver),
				lineHeight: int32Reader.read(buffer, resolver),
				offsetX: int32Reader.read(buffer, resolver),
				offsetY: int32Reader.read(buffer, resolver),
				x: int32Reader.read(buffer, resolver),
				y: int32Reader.read(buffer, resolver),
				width: int32Reader.read(buffer, resolver),
				height: int32Reader.read(buffer, resolver),
				u0: int32Reader.read(buffer, resolver),
				v0: int32Reader.read(buffer, resolver),
				u1: int32Reader.read(buffer, resolver),
				v1: int32Reader.read(buffer, resolver),
			});
		}

		const indexCount = int32Reader.read(buffer, resolver);
		const indices: number[] = [];
		for (let i = 0; i < indexCount; i++) {
			indices.push(int32Reader.read(buffer, resolver));
		}

		const fontData = {
			name,
			filename,
			base: baseVal,
			fixedWidth,
			lineHeight,
			uiHeight,
			wordBreak,
			hasFixedWidth,
			atlas: name,
			chardatas,
			indices,
		};

		return {
			export: {
				type: 'json',
				data: JSON.stringify(fontData, null, '\t'),
			},
		};
	},

	write() {
		throw new Error('BitmapFontContentReader.write not implemented');
	},
};
