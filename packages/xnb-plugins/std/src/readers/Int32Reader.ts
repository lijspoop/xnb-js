import type { ReaderDefinitionBase } from '@lijspoop/xnb';

export const Int32Reader: ReaderDefinitionBase<number> = {
	type: 'Int32',
	isValueType: true,
	fullTypes: [
		'Microsoft.Xna.Framework.Content.Int32Reader',
		'System.Int32',
	],
	read(buffer): number {
		return buffer.readInt32();
	},
	write(buffer, content) {
		buffer.writeInt32(content);
	},
};

export default Int32Reader;
