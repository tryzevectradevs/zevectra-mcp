import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';
import {ZevectraClient} from 'zevectra-sdk';
import {toolsFor} from './tools.js';
import {LedgerReader,readerConfig} from 'zevectra-indexer/ledger';
const ledger=process.env.ZEVECTRA_ENABLE_CHAIN_READS==='true'?new LedgerReader(readerConfig(process.env)):undefined;
const client=new ZevectraClient({baseUrl:process.env.ZEVECTRA_API_URL||'http://127.0.0.1:8787',token:process.env.ZEVECTRA_API_TOKEN||''});
const server=new McpServer({name:'zevectra-simulation',version:'0.1.0'});
for(const t of toolsFor(client,{writes:process.env.ZEVECTRA_ENABLE_SIM_WRITES==='true',ledger})){
 server.registerTool(t.name,{description:t.description,inputSchema:t.schema,annotations:t.annotations},async args=>{
  try{return {content:[{type:'text',text:JSON.stringify(await t.run(args),(_,v)=>typeof v==='bigint'?String(v):v)}]};}
  catch{return {isError:true,content:[{type:'text',text:'Tool request failed. Check endpoint, permissions and input.'}]};}
 });
}
await server.connect(new StdioServerTransport());
