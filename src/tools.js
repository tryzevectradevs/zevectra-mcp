import { z } from 'zod';
const input={poolId:z.literal('demo'),amount:z.string().regex(/^[1-9][0-9]{0,77}$/),ttl:z.number().int().min(1).max(86400)};
const id={id:z.string().regex(/^[a-zA-Z0-9-]{1,100}$/)};
export function toolsFor(client,{writes=false,ledger}={}){
  const tool=(name,description,schema,run,readOnlyHint=true)=>({name,description,schema,run,annotations:{readOnlyHint,destructiveHint:!readOnlyHint,openWorldHint:false}});
  const list=[
    tool('get_liquidity_capacity','Read simulated pool capacity.',{},()=>client.capacity()),
    tool('estimate_reservation','Quote simulated capacity; does not reserve.',input,x=>client.quote(x)),
    tool('get_reservation_status','Read simulated commitment status.',id,x=>client.status(x.id)),
    tool('verify_commitment','Check whether a simulated reservation is active.',id,async x=>{const r=await client.status(x.id);return {id:x.id,active:r.status==='reserved',status:r.status,mode:'simulation'};})
  ];
  if(writes)list.push(tool('create_simulated_reservation','Create a reservation in the simulation only.',{...input,idempotencyKey:z.string().regex(/^[a-zA-Z0-9._:-]{1,100}$/)},({idempotencyKey,...x})=>client.reserve(x,{idempotencyKey}),false),tool('release_simulated_reservation','Release a simulated reservation.',id,x=>client.release(x.id),false),tool('settle_simulated_reservation','Consume simulated capacity only; no money moves.',id,x=>client.settle(x.id),false));
  if(ledger){const bytes32={id:z.string().regex(/^0x[0-9a-fA-F]{64}$/)};for(const t of [tool('read_onchain_pool','Read operator-declared pool accounting at a confirmed block; does not verify asset backing.',bytes32,x=>ledger.pool(x.id)),tool('read_onchain_commitment','Inspect ledger commitment and expiry at a confirmed block; no asset custody proof.',bytes32,x=>ledger.reservation(x.id))]){t.annotations.openWorldHint=true;list.push(t);}}
  return list;
}
