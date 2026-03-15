// Copyright 2016 Google LLC
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//    http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

'use strict';

const path = require('path');
const { google } = require('googleapis');

const people = google.people('v1');

async function runSample() {
    // Obtain user credentials to use for the request
    const auth = new google.auth.GoogleAuth({
        keyfilePath: path.join(__dirname, '../client.json'),
        scopes: ['https://www.googleapis.com/auth/contacts'],
    });
    const client = await auth.getClient();
    google.options({ auth: client });

    // List all user's contact groups
    // https://developers.google.com/people/api/rest/v1/contactGroups
    const { data: groups } = await people.people.get({
        resourceName: 'contactGroups',
    });
    console.log('Contact Groups:\n', groups);

    // List all user connections / contacts
    // https://developers.google.com/people/api/rest/v1/people.connections
    const {
        data: { connections },
    } = await people.people.connections.list({
        personFields: ['names', 'emailAddresses'],
        resourceName: 'people/me',
        pageSize: 10,
    });
    console.log("\n\nUser's Connections:\n");
    connections.forEach(c => console.log(c));

    // Create a new contact
    // https://developers.google.com/people/api/rest/v1/people/createContact
    const { data: newContact } = await people.people.createContact({
        requestBody: {
            emailAddresses: [{ value: 'john@doe.com' }],
            names: [
                {
                    displayName: 'John Doe',
                    familyName: 'Doe',
                    givenName: 'John',
                },
            ],
        },
    });
    console.log('\n\nCreated Contact:', newContact);
}

if (module === require.main) {
    runSample().catch(console.error);
}



//

async function batchGetPeopleOAuth() {
    const accessToken = "YOUR_OAUTH_ACCESS_TOKEN"; // <-- Replace with your token

    const resourceNames = [
        "people/c123456789",
        "people/c987654321"
    ];

    const params = new URLSearchParams({
        personFields: "names,emailAddresses,phoneNumbers"
    });

    // Add each resourceName as a repeated query param
    resourceNames.forEach(name => params.append("resourceNames", name));

    const url = `https://people.googleapis.com/v1/people:batchGet?${params.toString()}`;

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${accessToken}`,
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        console.log("BatchGet Response:", JSON.stringify(data, null, 2));

    } catch (err) {
        console.error("Request failed:", err.message);
    }
}

batchGetPeopleOAuth();


module.exports = runSample;