import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class Json2videoApi implements ICredentialType {
        name = 'N8nDevJson2videoApi';

        displayName = 'Json2video API';

        icon: Icon = { light: 'file:../nodes/Json2video/json2video.svg', dark: 'file:../nodes/Json2video/json2video.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.json2video.com/v2',
                        required: true,
                        placeholder: 'https://api.json2video.com/v2',
                        description: 'The base URL of your Json2video API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
