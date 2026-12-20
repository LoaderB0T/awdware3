/** @jest-config-loader ts-node */
/* eslint-disable */
import { getConfig } from '../../config/jest.config';

export default getConfig('host', { roots: ['src'] });
