import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';
import {ZevectraClient} from 'zevectra-sdk';
import {toolsFor} from './tools.js';
const client=new ZevectraClient({baseUrl:process.env.ZEVECTRA_API_URL||'http://127.0.0.1:8787',token:process.env.ZEVECTRA_API_TOKEN||''});
const server=new McpServer({name:'zevectra-simulation',version:'0.1.0'});
for(const t of toolsFor(client,{writes:process.env.ZEVECTRA_ENABLE_SIM_WRITES==='true'})){
 server.registerTool(t.name,{description:t.description,inputSchema:t.schema,annotations:t.annotations},async args=>{
  try{return {content:[{type:'text',text:JSON.stringify(await t.run(args))}]};}
  catch{return {isError:true,content:[{type:'text',text:'Simulation API request failed. Check endpoint, permissions and input.'}]};}
 });
}
await server.connect(new StdioServerTransport());
