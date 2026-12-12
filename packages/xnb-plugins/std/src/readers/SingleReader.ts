import type { ReaderDefinitionBase } from '@lijspoop/xnb';

export const SingleReader: ReaderDefinitionBase<number> = {
	type: 'Single',
	isValueType: false,
	fullTypes: [
		'Microsoft.Xna.Framework.Content.SingleReader',
		'System.Single',
	],

	read(buffer) {
		return buffer.readSingle();
	},

	write(buffer, content, resolver) {
		resolver.writeReaderIndex(
			buffer,
			'Microsoft.Xna.Framework.Content.SingleReader',
		);
		buffer.writeSingle(content);
	},
};
