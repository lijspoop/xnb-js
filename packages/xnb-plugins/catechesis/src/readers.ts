import {
	EffectReader,
	Int32Reader,
	SingleReader,
	StringReader,
	Texture2DReader,
	VideoReader,
} from '@lijspoop/xnb-plugin-std';

import { ConfigReader } from './readers/ConfigReader.ts';
import { FntContentReader } from './readers/FntContentReader.ts';
import { PngReader } from './readers/PngReader.ts';
import { XmlContentReader } from './readers/XmlContentReader.ts';

export const readers = {
	'Effect': EffectReader,
	'Int32': Int32Reader,
	'Single': SingleReader,
	'String': StringReader,
	'Texture2D': Texture2DReader,
	'Video': VideoReader,
	'Config': ConfigReader,
	'FntContent': FntContentReader,
	'Png': PngReader,
	'XmlContent': XmlContentReader,
};

export default readers;
