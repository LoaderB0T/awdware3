/** @jest-config-loader ts-node */
// eslint-disable-next-line @nx/enforce-module-boundaries
import { getConfig } from '../../../config/jest.config';

export default getConfig('modules/projects', { pathToRoot: '../../../' });
