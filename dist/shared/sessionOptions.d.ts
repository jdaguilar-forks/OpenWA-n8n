import type { ILoadOptionsFunctions, INodePropertyOptions } from 'n8n-workflow';
/**
 * loadOptions method shared by the OpenWA and OpenWA Trigger nodes.
 *
 * Fetches the sessions from the configured OpenWA server and returns them as
 * dropdown options. The option label is the human-friendly session name (with
 * its status), while the stored value is the session UUID — which is what every
 * `/api/sessions/:id/*` endpoint actually expects. This lets users pick a
 * session by name without ever seeing or typing a UUID.
 */
export declare function getSessions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]>;
