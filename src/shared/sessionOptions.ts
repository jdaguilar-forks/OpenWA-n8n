import type { ILoadOptionsFunctions, INodePropertyOptions } from 'n8n-workflow';

interface SessionListItem {
  id: string;
  name: string;
  status?: string;
}

/**
 * loadOptions method shared by the OpenWA and OpenWA Trigger nodes.
 *
 * Fetches the sessions from the configured OpenWA server and returns them as
 * dropdown options. The option label is the human-friendly session name (with
 * its status), while the stored value is the session UUID — which is what every
 * `/api/sessions/:id/*` endpoint actually expects. This lets users pick a
 * session by name without ever seeing or typing a UUID.
 */
export async function getSessions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
  const credentials = await this.getCredentials('openWaApi');
  const baseUrl = (credentials.serverUrl as string).replace(/\/$/, '');

  const response = await this.helpers.httpRequestWithAuthentication.call(this, 'openWaApi', {
    method: 'GET',
    url: `${baseUrl}/api/sessions`,
    json: true,
  });

  // OpenWA wraps responses as { success, data, meta }; tolerate a bare array too.
  const sessions = (
    Array.isArray(response) ? response : ((response as { data?: unknown }).data ?? [])
  ) as SessionListItem[];

  if (sessions.length === 0) {
    return [
      {
        name: 'No Sessions Found — Create One In The OpenWA Dashboard First',
        value: '',
      },
    ];
  }

  return sessions.map(session => ({
    name: session.status ? `${session.name} (${session.status})` : session.name,
    value: session.id,
    description: `Session UUID: ${session.id}`,
  }));
}
