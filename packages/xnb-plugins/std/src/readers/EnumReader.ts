import type { ReaderDefinitionBase } from '@lijspoop/xnb';

export const EnumReader: ReaderDefinitionBase<number> = {
	type: 'Enum',
	isValueType: true,
	fullTypes: [
		'Microsoft.Xna.Framework.Content.EnumReader',
	],
	read(buffer) {
		return buffer.readInt32();
	},
	write(buffer, content) {
		buffer.writeInt32(content);
	},
};

export default EnumReader;
