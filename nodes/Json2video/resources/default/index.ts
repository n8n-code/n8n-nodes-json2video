import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Get Movies",
					"value": "Get Movies",
					"action": "Get the status of your movies",
					"description": "Get the status any of your movies by passing your project ID in the <code>project</code> query parameter. You can get your project ID from the response of the POST request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/movies"
						}
					}
				},
				{
					"name": "New Movie",
					"value": "New Movie",
					"action": "Create a new movie",
					"description": "Submit a new movie rendering job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/movies"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /movies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Movies"
					]
				}
			}
		},
		{
			"displayName": "POST /movies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Cache",
			"name": "cache",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "cache",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "comment",
			"type": "string",
			"default": "",
			"description": "Used for adding your comments",
			"routing": {
				"send": {
					"property": "comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Draft",
			"name": "draft",
			"type": "options",
			"default": true,
			"description": "Draft movies include a watermark. Check your plan how many draft and final movies you have",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"property": "draft",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Elements",
			"name": "elements",
			"type": "json",
			"default": "[\n  {\n    \"cache\": false,\n    \"duration\": 7.3,\n    \"extra-time\": 0.5,\n    \"start\": 0,\n    \"z-index\": 3,\n    \"chroma-key\": {\n      \"color\": \"#00b140\",\n      \"tolerance\": 25\n    },\n    \"crop\": {\n      \"x\": 0,\n      \"y\": 0\n    },\n    \"position\": \"custom\",\n    \"rotate\": {\n      \"angle\": 0,\n      \"speed\": 0\n    },\n    \"scale\": {\n      \"height\": -1,\n      \"width\": -1\n    },\n    \"x\": 0,\n    \"y\": 0,\n    \"loop\": -1,\n    \"muted\": false,\n    \"volume\": 5\n  }\n]",
			"routing": {
				"send": {
					"property": "elements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Fps",
			"name": "fps",
			"type": "number",
			"default": 25,
			"description": "Frames per second",
			"routing": {
				"send": {
					"property": "fps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Height",
			"name": "height",
			"type": "number",
			"default": 360,
			"routing": {
				"send": {
					"property": "height",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Quality",
			"name": "quality",
			"type": "options",
			"default": "high",
			"options": [
				{
					"name": "Low",
					"value": "low"
				},
				{
					"name": "Medium",
					"value": "medium"
				},
				{
					"name": "High",
					"value": "high"
				}
			],
			"routing": {
				"send": {
					"property": "quality",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Resolution",
			"name": "resolution",
			"type": "options",
			"default": "sd",
			"options": [
				{
					"name": "Sd",
					"value": "sd"
				},
				{
					"name": "Hd",
					"value": "hd"
				},
				{
					"name": "Full Hd",
					"value": "full-hd"
				},
				{
					"name": "Squared",
					"value": "squared"
				},
				{
					"name": "Instagram Story",
					"value": "instagram-story"
				},
				{
					"name": "Instagram Feed",
					"value": "instagram-feed"
				},
				{
					"name": "Twitter Landscape",
					"value": "twitter-landscape"
				},
				{
					"name": "Twitter Portrait",
					"value": "twitter-portrait"
				}
			],
			"routing": {
				"send": {
					"property": "resolution",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scenes",
			"name": "scenes",
			"type": "json",
			"default": "[\n  {\n    \"background-color\": \"#FF0000\",\n    \"cache\": true,\n    \"duration\": -1,\n    \"elements\": [\n      {\n        \"cache\": false,\n        \"duration\": 7.3,\n        \"extra-time\": 0.5,\n        \"start\": 0,\n        \"z-index\": 3,\n        \"chroma-key\": {\n          \"color\": \"#00b140\",\n          \"tolerance\": 25\n        },\n        \"crop\": {\n          \"x\": 0,\n          \"y\": 0\n        },\n        \"position\": \"custom\",\n        \"rotate\": {\n          \"angle\": 0,\n          \"speed\": 0\n        },\n        \"scale\": {\n          \"height\": -1,\n          \"width\": -1\n        },\n        \"x\": 0,\n        \"y\": 0,\n        \"loop\": -1,\n        \"muted\": false,\n        \"volume\": 5\n      }\n    ],\n    \"transition\": {\n      \"duration\": 1.5,\n      \"style\": \"circleopen\",\n      \"type\": \"xfade\"\n    }\n  }\n]",
			"routing": {
				"send": {
					"property": "scenes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{}",
			"description": "Movie advanced settings",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
		{
			"displayName": "Width",
			"name": "width",
			"type": "number",
			"default": 640,
			"routing": {
				"send": {
					"property": "width",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"New Movie"
					]
				}
			}
		},
];
