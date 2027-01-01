(function(root){
// [category, pattern, what to write instead]
const R=[
['Who should live there',/\b(?:perfect|ideal|great|suitable|best)\s+for\s+(?:a\s+|an\s+|the\s+)?(?:\w+\s+){0,2}?(?:famil(?:y|ies)|couples?|singles?|seniors?|retirees?|students?|professionals?|bachelors?|newlyweds?|empty[- ]nesters?|kids|children)\b/gi,'Name the feature: bedrooms, floor plan, yard.'],
['Who should live there',/\b(?:no (?:kids|children)|adults? only|singles only|couples only|mature (?:couple|person|tenant|adult)s?|empty[- ]nesters?|bachelor pad|family[- ](?:friendly|oriented)|young professionals?|able[- ]bodied)\b/gi,'Describe the home, not the person. Some senior housing has its own rules, so ask your broker.'],
['Who lives nearby',/\b(?:exclusive (?:neighborhood|community|area)|integrated (?:neighborhood|community|area)|(?:christian|jewish|muslim|catholic|hispanic|latino|asian|black|white|ethnic|immigrant) (?:neighborhood|community|area|family|families)|good neighbors|traditional neighborhood)\b/gi,'Leave it out. Write about the street or the building.'],
['Who lives nearby',/\b(?:near|close to|next to|steps from|minutes from|walk(?:ing distance)? to)\s+(?:the\s+|a\s+)?(?:[\w.']+\s+){0,2}?(?:church|synagogue|mosque|temple)(?:es|s)?\b/gi,'Use a neutral landmark, such as a park or a library, with the distance.'],
['Safety',/\b(?:safe|secure|crime[- ]free|low[- ]crime),?\s+(?:\w+\s+)?(?:street|area|neighborhood|community|block|location|part of town)\b|\b(?:low crime|very safe|safest)\b/gi,'Name what is there: dead-end street, street lights, fenced yard.'],
['Schools',/\b(?:great|good|best|top|top[- ]rated|excellent|award[- ]winning|desirable|amazing)\s+(?:\w+\s+)?schools?(?:\s+district)?\b/gi,'Name the district and ask buyers to confirm the school assignment.'],
['Distance',/\b(?:within\s+)?walking distance\b|\bsteps (?:from|to|away)\b|\bstone['’]s throw\b/gi,'Give the measured distance, such as 0.4 miles.'],
['Promise or claim',/\b(?:great|good|solid|smart|excellent)\s+investment\b|\bwill (?:only )?(?:appreciate|go up|increase in value)\b|\bguaranteed\b|\bnever floods?\b|\bwon['’]t last\b|\bpriced to sell\b|\bbest (?:price|deal|value|home|house)\b/gi,'Leave it out, or name a fact with a document.'],
['Needs a document',/\b(?:brand[- ]new|all new|new|newer|updated|renovated|remodeled|replaced)\s+(?:\w+\s+)?(?:roof|furnace|hvac|ac|windows?|plumbing|wiring|electrical|water heater|boiler|systems?|kitchen|bath(?:room)?s?|appliances)\b/gi,'Add the year, and keep the invoice in your file.']
];
function check(text){const h=[];for(const[cat,re,tip]of R){re.lastIndex=0;let m;while((m=re.exec(text)))h.push({start:m.index,end:m.index+m[0].length,text:m[0],cat,tip})}
h.sort((a,b)=>a.start-b.start||b.end-a.end);const o=[];for(const x of h)if(!o.length||x.start>=o[o.length-1].end)o.push(x);return o}
root.ListingCheck={check};if(typeof module!=='undefined')module.exports={check}})(typeof window!=='undefined'?window:globalThis);
