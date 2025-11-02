import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

resolver.define('getText', async (req) => {
  
  console.log(req);

    try {
      const url = route`/rest/api/3/user?accountId=5ea69a5ab882f90bae0986c1`;
      console.log(url.toString());
      const response = await api.asApp().requestJira(url, {
        headers: {
          'Accept': 'application/json'
        }
      });
      console.log('Status code:', response.statusCode);

      //const users = response.body;
      const user = response.body;

      //console.log('typeof users:', typeof users);
      console.log('typeof user:', typeof user);
      //console.log('Array.isArray(users):', Array.isArray(users));
      //console.log('users:', JSON.stringify(users, null, 2));


      //const activeUsers = users.filter(user => user.active);
      //const numberOfActiveUsers = activeUsers.length;
      //console.log(numberOfActiveUsers);
      
      return 'Hello, world! '; // + numberOfActiveUsers;
    } catch (error) {
      console.error('Request failed:', error);
      return `Error: ${error.message}`;
  }

});

export const handler = resolver.getDefinitions();
