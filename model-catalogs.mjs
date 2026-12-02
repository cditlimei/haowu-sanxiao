async function requestCatalog(file, message){
 try{
  const response=await fetch(new URL(file,import.meta.url),{cache:'no-cache'});
  if(!response.ok)throw Error(message);
  return {data:await response.json()};
 }catch(error){return {error};}
}
export const householdCatalog=requestCatalog('./data/household-assets.json','Household catalog unavailable');
export const tripoCatalog=requestCatalog('./data/tripo-assets.json','Asset catalog unavailable');
