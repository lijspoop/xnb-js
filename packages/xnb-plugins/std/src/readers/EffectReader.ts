import type { ReaderDefinitionBase, XnbContentObject } from '@lijspoop/xnb';

export const EffectReader: ReaderDefinitionBase<XnbContentObject<ArrayBuffer | Uint8Array>> = {
	type: 'Effect',
	isValueType: false,
	fullTypes: [
		'Microsoft.Xna.Framework.Content.EffectReader',
		'Microsoft.Xna.Framework.Graphics.Effect',
	],

	read(buffer, resolver) {
		const uint32Reader = resolver.getReader('UInt32');

		const size = uint32Reader.read(buffer, resolver);
		const bytecode = buffer.read(size);

		return { export: { type: this.type, data: bytecode } };
	},

	write(buffer, content, resolver) {
		resolver.writeReaderIndex(
			buffer,
			'Microsoft.Xna.Framework.Content.EffectReader',
		);

		const data = content.export!.data;

		buffer.writeUInt32(data.byteLength);
		buffer.concat(data);
	},
};
