import type { ReaderDefinitionBase } from '@lijspoop/xnb';

export const DoubleReader: ReaderDefinitionBase<number> = {
	type: 'Double',
	isValueType: true,
	fullTypes: [
		'Microsoft.Xna.Framework.Content.DoubleReader',
		'System.Double',
	],
	read(buffer) {
		return buffer.readDouble();
	},
	write(buffer, content, resolver) {
		resolver.writeReaderIndex(
			buffer,
			'Microsoft.Xna.Framework.Content.DoubleReader',
		);
		buffer.writeDouble(content);
	},
};
