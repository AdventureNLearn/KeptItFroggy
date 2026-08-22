#!/usr/bin/env python3
"""Emit src/kept/data/atlas.ts — every UN member + three observer/other desks."""
from pathlib import Path

# Compact row:
# id, iso3, name_en, name_native, legis_en, legis_native, chamber,
# system, chambers, seats, electoral, pluralism, region, langs, blocs, kit, un
# kit: f=full i=identity a=atlas

ROWS = r"""
af|AFG|Afghanistan|افغانستان|Leadership Council|رهبری شورا|none|transitional|none||other|none|asia|ps,fa|nam|a|1
al|ALB|Albania|Shqipëria|Kuvendi|Kuvendi i Shqipërisë|Kuvendi|parliamentary|unicameral|140|pr|competitive|europe|sq|nato,osce,nam|a|1
dz|DZA|Algeria|الجزائر|People's National Assembly|المجلس الشعبي الوطني|Assembly|presidential|bicameral|407|pr|dominant-party|africa|ar|au,al,opec,nam|a|1
ad|AND|Andorra|Andorra|General Council|Consell General|Consell General|parliamentary|unicameral|28|mixed|competitive|europe|ca|osce|a|1
ao|AGO|Angola|Angola|National Assembly|Assembleia Nacional|Assembly|presidential|unicameral|220|pr|dominant-party|africa|pt|au,opec,sadc,nam|a|1
ag|ATG|Antigua and Barbuda|Antigua and Barbuda|House of Representatives|House of Representatives|House|constitutional-monarchy|bicameral|17|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
ar|ARG|Argentina|Argentina|Chamber of Deputies|Cámara de Diputados|Chamber|presidential|bicameral|257|pr|competitive|americas|es|oas,g20,mercosur,celac|i|1
am|ARM|Armenia|Հայաստան|National Assembly|Ազգային ժողով|Assembly|parliamentary|unicameral|107|pr|competitive|asia|hy|csto,eaeu,osce,nam|a|1
au|AUS|Australia|Australia|House of Representatives|House of Representatives|House|constitutional-monarchy|bicameral|151|other|competitive|oceania|en|oecd,g20,g7,fiveeyes,aukus,quad,commonwealth,cptpp|i|1
at|AUT|Austria|Österreich|National Council|Nationalrat|Nationalrat|parliamentary|bicameral|183|pr|competitive|europe|de|eu,oecd,osce|a|1
az|AZE|Azerbaijan|Azərbaycan|National Assembly|Milli Məclis|Milli Majlis|presidential|unicameral|125|mixed|dominant-party|asia|az|nam,osce,opec|a|1
bs|BHS|Bahamas|Bahamas|House of Assembly|House of Assembly|House|constitutional-monarchy|bicameral|39|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
bh|BHR|Bahrain|البحرين|Council of Representatives|مجلس النواب|Council|constitutional-monarchy|bicameral|40|other|dominant-party|asia|ar|al,gcc,nam|a|1
bd|BGD|Bangladesh|বাংলাদেশ|Jatiya Sangsad|জাতীয় সংসদ|Jatiya Sangsad|parliamentary|unicameral|350|fptp|dominant-party|asia|bn|commonwealth,nam,oic|a|1
bb|BRB|Barbados|Barbados|House of Assembly|House of Assembly|House|parliamentary|bicameral|30|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
by|BLR|Belarus|Беларусь|House of Representatives|Палата прадстаўнікоў|House|presidential|bicameral|110|other|one-party|europe|be,ru|csto,eaeu,sco,osce|a|1
be|BEL|Belgium|België / Belgique|Chamber of Representatives|Kamer van Volksvertegenwoordigers|Chamber|constitutional-monarchy|bicameral|150|pr|competitive|europe|nl,fr,de|eu,nato,oecd,osce|a|1
bz|BLZ|Belize|Belize|House of Representatives|House of Representatives|House|constitutional-monarchy|bicameral|31|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
bj|BEN|Benin|Bénin|National Assembly|Assemblée nationale|Assembly|presidential|unicameral|109|pr|competitive|africa|fr|au,ecowas,nam|a|1
bt|BTN|Bhutan|འབྲུག་ཡུལ་|National Assembly|གི་རྒྱལ་ཡོངས་ཚོགས་འདུ་|Assembly|constitutional-monarchy|bicameral|47|fptp|competitive|asia|dz|nam|a|1
bo|BOL|Bolivia|Bolivia|Chamber of Deputies|Cámara de Diputados|Chamber|presidential|bicameral|130|mixed|competitive|americas|es|oas,celac,nam|a|1
ba|BIH|Bosnia and Herzegovina|Bosna i Hercegovina|House of Representatives|Predstavnički dom|House|parliamentary|bicameral|42|pr|competitive|europe|bs,hr,sr|osce,nato|a|1
bw|BWA|Botswana|Botswana|National Assembly|National Assembly|Assembly|parliamentary|unicameral|69|fptp|competitive|africa|en,tn|au,sadc,commonwealth,nam|a|1
br|BRA|Brazil|Brasil|Chamber of Deputies|Câmara dos Deputados|Chamber|presidential|bicameral|513|pr|competitive|americas|pt|oas,brics,g20,mercosur,celac|i|1
bn|BRN|Brunei|Brunei Darussalam|Legislative Council|Majlis Mesyuarat Negara|Council|absolute-monarchy|unicameral|36|appointed|none|asia|ms|asean,nam,oic|a|1
bg|BGR|Bulgaria|България|National Assembly|Народно събрание|Assembly|parliamentary|unicameral|240|pr|competitive|europe|bg|eu,nato,osce|a|1
bf|BFA|Burkina Faso|Burkina Faso|Transitional Legislative Assembly|Assemblée législative de transition|Assembly|military|unicameral|71|appointed|none|africa|fr|au,ecowas,nam|a|1
bi|BDI|Burundi|Burundi|National Assembly|Assemblée nationale|Assembly|presidential|bicameral|111|pr|dominant-party|africa|fr,rn|au,nam|a|1
cv|CPV|Cabo Verde|Cabo Verde|National Assembly|Assembleia Nacional|Assembly|semi-presidential|unicameral|72|pr|competitive|africa|pt|au,ecowas,nam|a|1
kh|KHM|Cambodia|កម្ពុជា|National Assembly|រដ្ឋសភា|Assembly|constitutional-monarchy|bicameral|125|pr|dominant-party|asia|km|asean,nam|a|1
cm|CMR|Cameroon|Cameroun|National Assembly|Assemblée nationale|Assembly|presidential|bicameral|180|mixed|dominant-party|africa|fr,en|au,nam|a|1
ca|CAN|Canada|Canada|House of Commons|Chambre des communes|Commons|constitutional-monarchy|bicameral|343|fptp|competitive|americas|en,fr|nato,oecd,g7,g20,fiveeyes,commonwealth,cptpp,oas|f|1
cf|CAF|Central African Republic|République centrafricaine|National Assembly|Assemblée nationale|Assembly|presidential|unicameral|140|fptp|transitional|africa|fr|au,nam|a|1
td|TCD|Chad|Tchad|National Transitional Council|Conseil national de transition|Council|transitional|unicameral|199|appointed|none|africa|fr,ar|au,al,nam|a|1
cl|CHL|Chile|Chile|Chamber of Deputies|Cámara de Diputados|Chamber|presidential|bicameral|155|pr|competitive|americas|es|oecd,oas,cptpp,pacific,celac|a|1
cn|CHN|China|中国|National People's Congress|全国人民代表大会|NPC|one-party|unicameral|2977|other|one-party|asia|zh|brics,sco,g20,nam|i|1
co|COL|Colombia|Colombia|House of Representatives|Cámara de Representantes|House|presidential|bicameral|188|pr|competitive|americas|es|oecd,oas,pacific,celac|a|1
km|COM|Comoros|Comores|Assembly of the Union|Assemblée de l'Union|Assembly|presidential|unicameral|24|fptp|competitive|africa|ar,fr|au,al,nam,oic|a|1
cg|COG|Congo|Congo|National Assembly|Assemblée nationale|Assembly|presidential|bicameral|151|fptp|dominant-party|africa|fr|au,opec,nam|a|1
cd|COD|DR Congo|République démocratique du Congo|National Assembly|Assemblée nationale|Assembly|semi-presidential|bicameral|500|mixed|competitive|africa|fr|au,sadc,nam|a|1
cr|CRI|Costa Rica|Costa Rica|Legislative Assembly|Asamblea Legislativa|Assembly|presidential|unicameral|57|pr|competitive|americas|es|oecd,oas,celac|a|1
ci|CIV|Côte d'Ivoire|Côte d'Ivoire|National Assembly|Assemblée nationale|Assembly|presidential|bicameral|255|fptp|dominant-party|africa|fr|au,ecowas,nam|a|1
hr|HRV|Croatia|Hrvatska|Sabor|Hrvatski sabor|Sabor|parliamentary|unicameral|151|pr|competitive|europe|hr|eu,nato,oecd,osce|a|1
cu|CUB|Cuba|Cuba|National Assembly of People's Power|Asamblea Nacional del Poder Popular|Assembly|one-party|unicameral|470|other|one-party|americas|es|oas,nam,celac|a|1
cy|CYP|Cyprus|Κύπρος|House of Representatives|Βουλή των Αντιπροσώπων|House|presidential|unicameral|56|pr|competitive|europe|el,tr|eu,osce,commonwealth|a|1
cz|CZE|Czechia|Česko|Chamber of Deputies|Poslanecká sněmovna|Chamber|parliamentary|bicameral|200|pr|competitive|europe|cs|eu,nato,oecd,osce|a|1
dk|DNK|Denmark|Danmark|Folketing|Folketinget|Folketing|constitutional-monarchy|unicameral|179|pr|competitive|europe|da|eu,nato,oecd,nordic,osce|a|1
dj|DJI|Djibouti|Djibouti|National Assembly|Assemblée nationale|Assembly|presidential|unicameral|65|mixed|dominant-party|africa|fr,ar|au,al,nam,oic|a|1
dm|DMA|Dominica|Dominica|House of Assembly|House of Assembly|House|parliamentary|unicameral|32|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
do|DOM|Dominican Republic|República Dominicana|Chamber of Deputies|Cámara de Diputados|Chamber|presidential|bicameral|190|pr|competitive|americas|es|oas,celac|a|1
ec|ECU|Ecuador|Ecuador|National Assembly|Asamblea Nacional|Assembly|presidential|unicameral|151|pr|competitive|americas|es|oas,celac,opec|a|1
eg|EGY|Egypt|مصر|House of Representatives|مجلس النواب|House|semi-presidential|bicameral|596|mixed|dominant-party|africa|ar|au,al,nam,oic,g20|a|1
sv|SLV|El Salvador|El Salvador|Legislative Assembly|Asamblea Legislativa|Assembly|presidential|unicameral|60|pr|dominant-party|americas|es|oas,celac|a|1
gq|GNQ|Equatorial Guinea|Guinea Ecuatorial|Chamber of Deputies|Cámara de los Diputados|Chamber|presidential|bicameral|100|pr|dominant-party|africa|es|au,opec,nam|a|1
er|ERI|Eritrea|ኤርትራ|National Assembly|ሃገራዊ ባይቶ|Assembly|one-party|unicameral|150|appointed|none|africa|ti,ar|au,nam|a|1
ee|EST|Estonia|Eesti|Riigikogu|Riigikogu|Riigikogu|parliamentary|unicameral|101|pr|competitive|europe|et|eu,nato,oecd,osce|a|1
sz|SWZ|Eswatini|eSwatini|House of Assembly|House of Assembly|House|absolute-monarchy|bicameral|59|other|none|africa|en,ss|au,sadc,commonwealth,nam|a|1
et|ETH|Ethiopia|ኢትዮጵያ|House of Peoples' Representatives|የሕዝብ ተወካዮች ምክር ቤት|House|parliamentary|bicameral|547|fptp|dominant-party|africa|am|au,nam,brics|a|1
fj|FJI|Fiji|Fiji|Parliament|Parliament of Fiji|Parliament|parliamentary|unicameral|55|pr|competitive|oceania|en|commonwealth,nam|a|1
fi|FIN|Finland|Suomi|Parliament|Eduskunta|Eduskunta|parliamentary|unicameral|200|pr|competitive|europe|fi,sv|eu,nato,oecd,nordic,osce|a|1
fr|FRA|France|France|National Assembly|Assemblée nationale|Assembly|semi-presidential|bicameral|577|other|competitive|europe|fr|eu,nato,oecd,g7,g20,osce|i|1
ga|GAB|Gabon|Gabon|National Assembly|Assemblée nationale|Assembly|presidential|bicameral|145|fptp|transitional|africa|fr|au,opec,nam|a|1
gm|GMB|Gambia|The Gambia|National Assembly|National Assembly|Assembly|presidential|unicameral|58|fptp|competitive|africa|en|au,ecowas,commonwealth,nam,oic|a|1
ge|GEO|Georgia|საქართველო|Parliament|საქართველოს პარლამენტი|Parliament|parliamentary|unicameral|150|pr|competitive|asia|ka|osce,nato|a|1
de|DEU|Germany|Deutschland|Bundestag|Deutscher Bundestag|Bundestag|parliamentary|bicameral|630|mixed|competitive|europe|de|eu,nato,oecd,g7,g20,osce|i|1
gh|GHA|Ghana|Ghana|Parliament|Parliament of Ghana|Parliament|presidential|unicameral|276|fptp|competitive|africa|en|au,ecowas,commonwealth,nam|a|1
gr|GRC|Greece|Ελλάδα|Hellenic Parliament|Βουλή των Ελλήνων|Parliament|parliamentary|unicameral|300|pr|competitive|europe|el|eu,nato,oecd,osce|a|1
gd|GRD|Grenada|Grenada|House of Representatives|House of Representatives|House|constitutional-monarchy|bicameral|15|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
gt|GTM|Guatemala|Guatemala|Congress|Congreso de la República|Congress|presidential|unicameral|160|pr|competitive|americas|es|oas,celac|a|1
gn|GIN|Guinea|Guinée|National Assembly|Assemblée nationale|Assembly|presidential|unicameral|114|pr|transitional|africa|fr|au,ecowas,nam|a|1
gw|GNB|Guinea-Bissau|Guiné-Bissau|National People's Assembly|Assembleia Nacional Popular|Assembly|semi-presidential|unicameral|102|pr|competitive|africa|pt|au,ecowas,nam|a|1
gy|GUY|Guyana|Guyana|National Assembly|National Assembly|Assembly|presidential|unicameral|65|pr|competitive|americas|en|oas,commonwealth,caricom,nam|a|1
ht|HTI|Haiti|Haïti|Chamber of Deputies|Chambre des députés|Chamber|presidential|bicameral|119|fptp|transitional|americas|fr,ht|oas,caricom,celac|a|1
hn|HND|Honduras|Honduras|National Congress|Congreso Nacional|Congress|presidential|unicameral|128|pr|competitive|americas|es|oas,celac|a|1
hu|HUN|Hungary|Magyarország|National Assembly|Országgyűlés|Assembly|parliamentary|unicameral|199|mixed|competitive|europe|hu|eu,nato,oecd,osce|a|1
is|ISL|Iceland|Ísland|Althing|Alþingi|Althing|parliamentary|unicameral|63|pr|competitive|europe|is|nato,oecd,nordic,osce|a|1
in|IND|India|भारत|Lok Sabha|लोक सभा|Lok Sabha|parliamentary|bicameral|543|fptp|competitive|asia|hi,en|brics,g20,quad,commonwealth,sco,nam|i|1
id|IDN|Indonesia|Indonesia|House of Representatives|Dewan Perwakilan Rakyat|DPR|presidential|bicameral|580|pr|competitive|asia|id|asean,g20,brics,opec,nam,oic|a|1
ir|IRN|Iran|ایران|Islamic Consultative Assembly|مجلس شورای اسلامی|Majlis|presidential|unicameral|290|fptp|dominant-party|asia|fa|nam,oic,sco,brics|a|1
iq|IRQ|Iraq|العراق|Council of Representatives|مجلس النواب|Council|parliamentary|unicameral|329|pr|competitive|asia|ar,ku|al,nam,oic,opec|a|1
ie|IRL|Ireland|Éire|Dáil Éireann|Dáil Éireann|Dáil|parliamentary|bicameral|174|pr|competitive|europe|en,ga|eu,oecd,osce|a|1
il|ISR|Israel|ישראל|Knesset|הכנסת|Knesset|parliamentary|unicameral|120|pr|competitive|asia|he,ar|oecd,osce|i|1
it|ITA|Italy|Italia|Chamber of Deputies|Camera dei Deputati|Chamber|parliamentary|bicameral|400|mixed|competitive|europe|it|eu,nato,oecd,g7,g20,osce|a|1
jm|JAM|Jamaica|Jamaica|House of Representatives|House of Representatives|House|constitutional-monarchy|bicameral|63|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
jp|JPN|Japan|日本|House of Representatives|衆議院|House|constitutional-monarchy|bicameral|465|mixed|competitive|asia|ja|oecd,g7,g20,quad,cptpp|i|1
jo|JOR|Jordan|الأردن|House of Representatives|مجلس النواب|House|constitutional-monarchy|bicameral|138|mixed|dominant-party|asia|ar|al,nam,oic|a|1
kz|KAZ|Kazakhstan|Қазақстан|Mäjilis|Мәжіліс|Mäjilis|presidential|bicameral|98|mixed|dominant-party|asia|kk,ru|csto,eaeu,sco,osce,nam|a|1
ke|KEN|Kenya|Kenya|National Assembly|National Assembly|Assembly|presidential|bicameral|349|fptp|competitive|africa|en,sw|au,commonwealth,nam|a|1
ki|KIR|Kiribati|Kiribati|House of Assembly|Maneaba ni Maungatabu|Maneaba|presidential|unicameral|45|fptp|competitive|oceania|en,gil|commonwealth,nam|a|1
kw|KWT|Kuwait|الكويت|National Assembly|مجلس الأمة|Assembly|constitutional-monarchy|unicameral|50|other|competitive|asia|ar|al,gcc,opec,nam,oic|a|1
kg|KGZ|Kyrgyzstan|Кыргызстан|Supreme Council|Жогорку Кеңеш|Jogorku Kenesh|presidential|unicameral|90|mixed|competitive|asia|ky,ru|csto,eaeu,sco,osce,nam|a|1
la|LAO|Laos|ລາວ|National Assembly|ສະພາແຫ່ງຊາດ|Assembly|one-party|unicameral|164|other|one-party|asia|lo|asean,nam|a|1
lv|LVA|Latvia|Latvija|Saeima|Saeima|Saeima|parliamentary|unicameral|100|pr|competitive|europe|lv|eu,nato,oecd,osce|a|1
lb|LBN|Lebanon|لبنان|Parliament|مجلس النواب|Parliament|parliamentary|unicameral|128|pr|competitive|asia|ar|al,nam,oic|a|1
ls|LSO|Lesotho|Lesotho|National Assembly|National Assembly|Assembly|constitutional-monarchy|bicameral|120|mixed|competitive|africa|en,st|au,sadc,commonwealth,nam|a|1
lr|LBR|Liberia|Liberia|House of Representatives|House of Representatives|House|presidential|bicameral|73|fptp|competitive|africa|en|au,ecowas,nam|a|1
ly|LBY|Libya|ليبيا|House of Representatives|مجلس النواب|House|transitional|unicameral|200|fptp|none|africa|ar|au,al,nam,oic,opec|a|1
li|LIE|Liechtenstein|Liechtenstein|Landtag|Landtag|Landtag|constitutional-monarchy|unicameral|25|pr|competitive|europe|de|osce,eea|a|1
lt|LTU|Lithuania|Lietuva|Seimas|Seimas|Seimas|semi-presidential|unicameral|141|mixed|competitive|europe|lt|eu,nato,oecd,osce|a|1
lu|LUX|Luxembourg|Lëtzebuerg|Chamber of Deputies|D'Chamber|Chamber|constitutional-monarchy|unicameral|60|pr|competitive|europe|lb,fr,de|eu,nato,oecd,osce|a|1
mg|MDG|Madagascar|Madagasikara|National Assembly|Antenimieram-pirenena|Assembly|semi-presidential|bicameral|163|fptp|competitive|africa|mg,fr|au,sadc,nam|a|1
mw|MWI|Malawi|Malawi|National Assembly|National Assembly|Assembly|presidential|unicameral|193|fptp|competitive|africa|en|au,sadc,commonwealth,nam|a|1
my|MYS|Malaysia|Malaysia|Dewan Rakyat|Dewan Rakyat|Dewan Rakyat|constitutional-monarchy|bicameral|222|fptp|competitive|asia|ms|asean,commonwealth,nam,oic,cptpp|a|1
mv|MDV|Maldives|ދިވެހިރާއްޖެ|People's Majlis|ރައްޔިތުންގެ މަޖިލިސް|Majlis|presidential|unicameral|93|fptp|competitive|asia|dv|commonwealth,nam,oic|a|1
ml|MLI|Mali|Mali|Transitional National Council|Conseil national de transition|Council|military|unicameral|147|appointed|none|africa|fr|au,nam,oic|a|1
mt|MLT|Malta|Malta|House of Representatives|Kamra tad-Deputati|House|parliamentary|unicameral|79|pr|competitive|europe|mt,en|eu,commonwealth,osce|a|1
mh|MHL|Marshall Islands|Aelōn̄ in M̧ajeļ|Nitijela|Nitijela|Nitijela|parliamentary|unicameral|33|fptp|competitive|oceania|en,mh|nam|a|1
mr|MRT|Mauritania|موريتانيا|National Assembly|الجمعية الوطنية|Assembly|presidential|unicameral|176|mixed|competitive|africa|ar|au,al,nam,oic|a|1
mu|MUS|Mauritius|Maurice|National Assembly|Assemblée nationale|Assembly|parliamentary|unicameral|70|fptp|competitive|africa|en,fr|au,sadc,commonwealth,nam|a|1
mx|MEX|Mexico|México|Chamber of Deputies|Cámara de Diputados|Chamber|presidential|bicameral|500|mixed|competitive|americas|es|oecd,g20,oas,cptpp,pacific,celac|i|1
fm|FSM|Micronesia|Federated States of Micronesia|Congress|Congress of the Federated States|Congress|presidential|unicameral|14|fptp|competitive|oceania|en|nam|a|1
md|MDA|Moldova|Moldova|Parliament|Parlamentul Republicii Moldova|Parliament|parliamentary|unicameral|101|pr|competitive|europe|ro|osce,nam|a|1
mc|MCO|Monaco|Monaco|National Council|Conseil national|Council|constitutional-monarchy|unicameral|24|mixed|competitive|europe|fr|osce|a|1
mn|MNG|Mongolia|Монгол|State Great Khural|Улсын Их Хурал|Khural|semi-presidential|unicameral|126|mixed|competitive|asia|mn|nam,osce|a|1
me|MNE|Montenegro|Crna Gora|Parliament|Skupština|Skupština|parliamentary|unicameral|81|pr|competitive|europe|sr|nato,osce|a|1
ma|MAR|Morocco|المغرب|House of Representatives|مجلس النواب|House|constitutional-monarchy|bicameral|395|pr|competitive|africa|ar|au,al,nam,oic|a|1
mz|MOZ|Mozambique|Moçambique|Assembly of the Republic|Assembleia da República|Assembly|presidential|unicameral|250|pr|dominant-party|africa|pt|au,sadc,commonwealth,nam|a|1
mm|MMR|Myanmar|မြန်မာ|Pyidaungsu Hluttaw|ပြည်ထောင်စုလွှတ်တော်|Hluttaw|military|bicameral||other|none|asia|my|asean,nam|a|1
na|NAM|Namibia|Namibia|National Assembly|National Assembly|Assembly|presidential|bicameral|104|pr|dominant-party|africa|en|au,sadc,commonwealth,nam|a|1
nr|NRU|Nauru|Nauru|Parliament|Parliament of Nauru|Parliament|parliamentary|unicameral|19|other|competitive|oceania|en,na|commonwealth,nam|a|1
np|NPL|Nepal|नेपाल|House of Representatives|प्रतिनिधि सभा|House|parliamentary|bicameral|275|mixed|competitive|asia|ne|nam|a|1
nl|NLD|Netherlands|Nederland|House of Representatives|Tweede Kamer|Tweede Kamer|constitutional-monarchy|bicameral|150|pr|competitive|europe|nl|eu,nato,oecd,osce|a|1
nz|NZL|New Zealand|Aotearoa|House of Representatives|House of Representatives|House|constitutional-monarchy|unicameral|123|mixed|competitive|oceania|en,mi|oecd,fiveeyes,cptpp,commonwealth|a|1
ni|NIC|Nicaragua|Nicaragua|National Assembly|Asamblea Nacional|Assembly|presidential|unicameral|90|pr|dominant-party|americas|es|oas,celac,nam|a|1
ne|NER|Niger|Niger|National Council|Conseil national|Council|military|unicameral|171|appointed|none|africa|fr|au,nam,oic|a|1
ng|NGA|Nigeria|Nigeria|House of Representatives|House of Representatives|House|presidential|bicameral|360|fptp|competitive|africa|en|au,ecowas,commonwealth,opec,nam,oic|i|1
kp|PRK|North Korea|조선민주주의인민공화국|Supreme People's Assembly|최고인민회의|SPA|one-party|unicameral|687|other|one-party|asia|ko|nam|a|1
mk|MKD|North Macedonia|Северна Македонија|Assembly|Собрание|Sobranie|parliamentary|unicameral|120|pr|competitive|europe|mk|nato,osce|a|1
no|NOR|Norway|Norge|Storting|Stortinget|Storting|constitutional-monarchy|unicameral|169|pr|competitive|europe|nb,nn|nato,oecd,nordic,osce|a|1
om|OMN|Oman|عُمان|Consultative Assembly|مجلس الشورى|Shura|absolute-monarchy|bicameral|90|other|none|asia|ar|al,gcc,nam,oic|a|1
pk|PAK|Pakistan|پاکستان|National Assembly|قومی اسمبلی|Assembly|parliamentary|bicameral|336|mixed|competitive|asia|ur,en|sco,commonwealth,nam,oic,brics|a|1
pw|PLW|Palau|Belau|House of Delegates|House of Delegates|House|presidential|bicameral|16|fptp|competitive|oceania|en,pau|nam|a|1
pa|PAN|Panama|Panamá|National Assembly|Asamblea Nacional|Assembly|presidential|unicameral|71|mixed|competitive|americas|es|oas,celac|a|1
pg|PNG|Papua New Guinea|Papua Niugini|National Parliament|National Parliament|Parliament|constitutional-monarchy|unicameral|118|other|competitive|oceania|en,tpi|commonwealth,nam,cptpp|a|1
py|PRY|Paraguay|Paraguay|Chamber of Deputies|Cámara de Diputados|Chamber|presidential|bicameral|80|pr|competitive|americas|es,gn|oas,mercosur,celac|a|1
pe|PER|Peru|Perú|Congress|Congreso de la República|Congress|presidential|unicameral|130|pr|competitive|americas|es,qu|oas,pacific,celac,cptpp|a|1
ph|PHL|Philippines|Pilipinas|House of Representatives|Kapulungan ng mga Kinatawan|House|presidential|bicameral|316|mixed|competitive|asia|en,fil|asean,nam|a|1
pl|POL|Poland|Polska|Sejm|Sejm Rzeczypospolitej Polskiej|Sejm|parliamentary|bicameral|460|pr|competitive|europe|pl|eu,nato,oecd,osce|a|1
pt|PRT|Portugal|Portugal|Assembly of the Republic|Assembleia da República|Assembly|semi-presidential|unicameral|230|pr|competitive|europe|pt|eu,nato,oecd,osce|a|1
qa|QAT|Qatar|قطر|Shura Council|مجلس الشورى|Shura|constitutional-monarchy|unicameral|45|mixed|none|asia|ar|al,gcc,nam,oic|a|1
kr|KOR|South Korea|대한민국|National Assembly|국회|Assembly|presidential|unicameral|300|mixed|competitive|asia|ko|oecd,g20,nam|f|1
md|MDA|Moldova|Moldova|Parliament|Parlamentul|Parliament|parliamentary|unicameral|101|pr|competitive|europe|ro|osce|a|1
ro|ROU|Romania|România|Chamber of Deputies|Camera Deputaților|Chamber|semi-presidential|bicameral|330|pr|competitive|europe|ro|eu,nato,oecd,osce|a|1
ru|RUS|Russia|Россия|State Duma|Государственная дума|Duma|presidential|bicameral|450|mixed|dominant-party|europe|ru|brics,csto,eaeu,sco,g20,osce|i|1
rw|RWA|Rwanda|Rwanda|Chamber of Deputies|Umutwe w'Abadepite|Chamber|presidential|bicameral|80|pr|dominant-party|africa|rw,en,fr|au,commonwealth,nam,eac|a|1
kn|KNA|Saint Kitts and Nevis|Saint Kitts and Nevis|National Assembly|National Assembly|Assembly|constitutional-monarchy|unicameral|15|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
lc|LCA|Saint Lucia|Saint Lucia|House of Assembly|House of Assembly|House|constitutional-monarchy|bicameral|17|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
vc|VCT|Saint Vincent and the Grenadines|Saint Vincent and the Grenadines|House of Assembly|House of Assembly|House|constitutional-monarchy|unicameral|21|fptp|competitive|americas|en|oas,commonwealth,caricom|a|1
ws|WSM|Samoa|Sāmoa|Legislative Assembly|Fono|Fono|parliamentary|unicameral|54|fptp|competitive|oceania|sm,en|commonwealth,nam|a|1
sm|SMR|San Marino|San Marino|Grand and General Council|Consiglio Grande e Generale|Council|parliamentary|unicameral|60|pr|competitive|europe|it|osce|a|1
st|STP|São Tomé and Príncipe|São Tomé e Príncipe|National Assembly|Assembleia Nacional|Assembly|semi-presidential|unicameral|55|pr|competitive|africa|pt|au,nam|a|1
sa|SAU|Saudi Arabia|المملكة العربية السعودية|Consultative Assembly|مجلس الشورى|Shura|absolute-monarchy|unicameral|150|appointed|none|asia|ar|al,gcc,g20,opec,nam,oic|a|1
sn|SEN|Senegal|Sénégal|National Assembly|Assemblée nationale|Assembly|presidential|unicameral|165|mixed|competitive|africa|fr|au,ecowas,nam,oic|a|1
rs|SRB|Serbia|Србија|National Assembly|Народна скупштина|Assembly|parliamentary|unicameral|250|pr|competitive|europe|sr|osce,nam|a|1
sc|SYC|Seychelles|Seychelles|National Assembly|National Assembly|Assembly|presidential|unicameral|35|mixed|competitive|africa|en,fr|au,sadc,commonwealth,nam|a|1
sl|SLE|Sierra Leone|Sierra Leone|Parliament|Parliament of Sierra Leone|Parliament|presidential|unicameral|149|pr|competitive|africa|en|au,ecowas,commonwealth,nam|a|1
sg|SGP|Singapore|Singapore|Parliament|Parliament of Singapore|Parliament|parliamentary|unicameral|99|fptp|dominant-party|asia|en,zh,ms,ta|asean,commonwealth,nam,cptpp|a|1
sk|SVK|Slovakia|Slovensko|National Council|Národná rada|Council|parliamentary|unicameral|150|pr|competitive|europe|sk|eu,nato,oecd,osce|a|1
si|SVN|Slovenia|Slovenija|National Assembly|Državni zbor|Assembly|parliamentary|bicameral|90|pr|competitive|europe|sl|eu,nato,oecd,osce|a|1
sb|SLB|Solomon Islands|Solomon Islands|National Parliament|National Parliament|Parliament|constitutional-monarchy|unicameral|50|fptp|competitive|oceania|en|commonwealth,nam|a|1
so|SOM|Somalia|Soomaaliya|House of the People|Golaha Shacabka|House|parliamentary|bicameral|275|other|transitional|africa|so,ar|au,al,nam,oic|a|1
za|ZAF|South Africa|South Africa|National Assembly|National Assembly|Assembly|parliamentary|bicameral|400|pr|competitive|africa|en,zu,xh,af|au,brics,g20,sadc,commonwealth,nam|i|1
ss|SSD|South Sudan|South Sudan|Reconstituted Transitional National Legislature|TNLA|Assembly|presidential|bicameral|550|appointed|transitional|africa|en|au,nam|a|1
es|ESP|Spain|España|Congress of Deputies|Congreso de los Diputados|Congress|constitutional-monarchy|bicameral|350|pr|competitive|europe|es|eu,nato,oecd,osce|a|1
lk|LKA|Sri Lanka|ශ්‍රී ලංකාව|Parliament|පාර්ලිමේන්තුව|Parliament|semi-presidential|unicameral|225|pr|competitive|asia|si,ta|commonwealth,nam|a|1
sd|SDN|Sudan|السودان|Transitional Legislative Council|المجلس التشريعي الانتقالي|Council|transitional|unicameral||appointed|none|africa|ar|au,al,nam,oic|a|1
sr|SUR|Suriname|Suriname|National Assembly|De Nationale Assemblée|Assembly|parliamentary|unicameral|51|pr|competitive|americas|nl|oas,caricom,celac,nam|a|1
se|SWE|Sweden|Sverige|Riksdag|Riksdagen|Riksdag|constitutional-monarchy|unicameral|349|pr|competitive|europe|sv|eu,nato,oecd,nordic,osce|a|1
ch|CHE|Switzerland|Schweiz / Suisse|National Council|Nationalrat / Conseil national|National Council|parliamentary|bicameral|200|pr|competitive|europe|de,fr,it|oecd,osce|a|1
sy|SYR|Syria|سوريا|People's Assembly|مجلس الشعب|Assembly|presidential|unicameral|250|other|transitional|asia|ar|al,nam,oic|a|1
tj|TJK|Tajikistan|Тоҷикистон|Assembly of Representatives|Маҷлиси намояндагон|Assembly|presidential|bicameral|63|mixed|dominant-party|asia|tg|csto,eaeu,sco,osce,nam|a|1
tz|TZA|Tanzania|Tanzania|National Assembly|Bunge|Bunge|presidential|unicameral|393|fptp|dominant-party|africa|sw,en|au,sadc,eac,commonwealth,nam|a|1
th|THA|Thailand|ประเทศไทย|House of Representatives|สภาผู้แทนราษฎร|House|constitutional-monarchy|bicameral|500|mixed|competitive|asia|th|asean,nam|a|1
tl|TLS|Timor-Leste|Timor-Leste|National Parliament|Parlamentu Nasionál|Parliament|semi-presidential|unicameral|65|pr|competitive|asia|pt,tet|asean,cplp,nam|a|1
tg|TGO|Togo|Togo|National Assembly|Assemblée nationale|Assembly|presidential|bicameral|113|pr|dominant-party|africa|fr|au,ecowas,nam|a|1
to|TON|Tonga|Tonga|Legislative Assembly|Fale Alea|Fale Alea|constitutional-monarchy|unicameral|26|other|competitive|oceania|to,en|commonwealth,nam|a|1
tt|TTO|Trinidad and Tobago|Trinidad and Tobago|House of Representatives|House of Representatives|House|parliamentary|bicameral|41|fptp|competitive|americas|en|oas,commonwealth,caricom,nam|a|1
tn|TUN|Tunisia|تونس|Assembly of People's Representatives|مجلس نواب الشعب|Assembly|presidential|unicameral|161|pr|competitive|africa|ar|au,al,nam,oic|a|1
tr|TUR|Türkiye|Türkiye|Grand National Assembly|Türkiye Büyük Millet Meclisi|Assembly|presidential|unicameral|600|pr|competitive|asia|tr|nato,oecd,g20,osce,nam|i|1
tm|TKM|Turkmenistan|Türkmenistan|Assembly|Mejlis|Mejlis|presidential|unicameral|125|other|one-party|asia|tk|nam,osce,oic|a|1
tv|TUV|Tuvalu|Tuvalu|Parliament|Palamene o Tuvalu|Palamene|parliamentary|unicameral|16|fptp|competitive|oceania|en,tvl|commonwealth,nam|a|1
ug|UGA|Uganda|Uganda|Parliament|Parliament of Uganda|Parliament|presidential|unicameral|529|fptp|dominant-party|africa|en|au,eac,commonwealth,nam|a|1
ua|UKR|Ukraine|Україна|Verkhovna Rada|Верховна Рада|Rada|semi-presidential|unicameral|450|mixed|competitive|europe|uk|osce|a|1
ae|ARE|United Arab Emirates|الإمارات|Federal National Council|المجلس الوطني الاتحادي|Council|absolute-monarchy|unicameral|40|other|none|asia|ar|al,gcc,opec,nam,oic|a|1
gb|GBR|United Kingdom|United Kingdom|House of Commons|House of Commons|Commons|constitutional-monarchy|bicameral|650|fptp|competitive|europe|en|nato,oecd,g7,g20,fiveeyes,aukus,commonwealth,osce|i|1
us|USA|United States|United States|House of Representatives|House of Representatives|House|presidential|bicameral|435|fptp|competitive|americas|en|nato,oecd,g7,g20,fiveeyes,aukus,quad,oas,cptpp|f|1
uy|URY|Uruguay|Uruguay|Chamber of Representatives|Cámara de Representantes|Chamber|presidential|bicameral|99|pr|competitive|americas|es|oas,mercosur,celac|a|1
uz|UZB|Uzbekistan|Oʻzbekiston|Legislative Chamber|Qonunchilik palatasi|Chamber|presidential|bicameral|150|other|dominant-party|asia|uz|sco,osce,nam,oic|a|1
vu|VUT|Vanuatu|Vanuatu|Parliament|Parliament of Vanuatu|Parliament|parliamentary|unicameral|52|fptp|competitive|oceania|bi,en,fr|commonwealth,nam|a|1
ve|VEN|Venezuela|Venezuela|National Assembly|Asamblea Nacional|Assembly|presidential|unicameral|277|mixed|dominant-party|americas|es|oas,opec,celac,nam|a|1
vn|VNM|Vietnam|Việt Nam|National Assembly|Quốc hội|Assembly|one-party|unicameral|500|other|one-party|asia|vi|asean,nam,cptpp|a|1
ye|YEM|Yemen|اليمن|House of Representatives|مجلس النواب|House|presidential|unicameral|301|fptp|none|asia|ar|al,nam,oic|a|1
zm|ZMB|Zambia|Zambia|National Assembly|National Assembly|Assembly|presidential|unicameral|167|fptp|competitive|africa|en|au,sadc,commonwealth,nam|a|1
zw|ZWE|Zimbabwe|Zimbabwe|National Assembly|National Assembly|Assembly|presidential|bicameral|280|fptp|dominant-party|africa|en|au,sadc,nam|a|1
va|VAT|Holy See|Sancta Sedes|Pontifical Commission|Pontificia Commissio|none|absolute-monarchy|none||appointed|none|europe|la,it||a|0
ps|PSE|Palestine|فلسطين|Palestinian Legislative Council|المجلس التشريعي الفلسطيني|Council|presidential|unicameral|132|mixed|none|asia|ar|al,nam,oic|a|0
tw|TWN|Taiwan|中華民國|Legislative Yuan|立法院|Yuan|presidential|unicameral|113|mixed|competitive|asia|zh||i|0
"""

KIT = {"f": "full", "i": "identity", "a": "atlas"}
SYSTEM = {
    "presidential": "presidential",
    "semi-presidential": "semi-presidential",
    "parliamentary": "parliamentary",
    "constitutional-monarchy": "constitutional-monarchy",
    "absolute-monarchy": "absolute-monarchy",
    "one-party": "one-party",
    "transitional": "transitional",
    "military": "military",
}
ALIASES = {
    "kr": ["keptsk"],
    "us": ["hor", "kepthor"],
    "ca": ["hoc", "kepthoc"],
}

def esc(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"')

seen = set()
rows = []
for line in ROWS.strip().splitlines():
    line = line.strip()
    if not line:
        continue
    parts = line.split("|")
    (
        iso2, iso3, en, native, legis_en, legis_native, chamber,
        system, chambers, seats, electoral, pluralism, region, langs, blocs, kit, un
    ) = (p.strip() for p in parts)
    if iso2 in seen:
        continue
    seen.add(iso2)
    seats_n = int(seats) if seats else None
    langs_l = [x for x in langs.split(",") if x]
    blocs_l = [x for x in blocs.split(",") if x]
    rows.append({
        "id": iso2,
        "iso3": iso3,
        "en": en,
        "native": native,
        "legis_en": legis_en,
        "legis_native": legis_native,
        "chamber": chamber if chamber != "none" else legis_en,
        "system": system,
        "chambers": chambers,
        "seats": seats_n,
        "electoral": electoral,
        "pluralism": pluralism,
        "region": region,
        "langs": langs_l,
        "blocs": blocs_l,
        "kit": KIT[kit],
        "un": un == "1",
    })

# notes for thin / special desks
NOTES = {
    "af": ("기능 중인 선출 입법부가 없습니다. 책상만 엽니다.", "No sitting elected legislature. Atlas desk only."),
    "mm": ("군정이 입법부를 정지했습니다.", "The junta suspended the legislature."),
    "er": ("1993년 이후 총선이 없었습니다.", "No national election since 1993."),
    "va": ("UN 옵서버. 선출 입법부가 없습니다.", "UN observer. No elected legislature."),
    "ps": ("UN 옵서버. 입법부 선거가 오래 정지돼 있습니다.", "UN observer. Legislative elections have been long suspended."),
    "tw": ("UN 회원이 아닙니다. 입법원은 기능하는 선출 입법부입니다.", "Not a UN member. The Legislative Yuan is a sitting elected legislature."),
    "kp": ("최고인민회의는 선출 형태를 띠나 경쟁 정당이 없습니다.", "The SPA is elected in form; there is no competitive party system."),
    "cn": ("전국인민대표대회. 중국공산당 일당 체제.", "National People's Congress. One-party system under the CPC."),
    "sa": ("자문 기구. 국왕 임명.", "Consultative body. Appointed by the king."),
    "ly": ("내전 이후 입법 권위가 분열돼 있습니다.", "Legislative authority remains split after civil war."),
    "sd": ("쿠데타 이후 과도 기구.", "Transitional body after the coup."),
    "ss": ("재구성 과도 입법부.", "Reconstituted transitional legislature."),
    "ye": ("전쟁으로 입법 기능이 정지·분열.", "War has suspended or split legislative function."),
    "ht": ("의석이 공석인 기간이 길었습니다.", "Prolonged vacancy of legislative seats."),
}

out = []
out.append('import type { AtlasDesk } from "@/kept/types";')
out.append("")
out.append("/** Structural atlas. Scoring corpora live in country kits, not here. */")
out.append("export const ATLAS: AtlasDesk[] = [")
for r in rows:
    aliases = ALIASES.get(r["id"], [])
    seats = "null" if r["seats"] is None else str(r["seats"])
    langs = ", ".join(f'"{x}"' for x in r["langs"])
    blocs = ", ".join(f'"{x}"' for x in r["blocs"])
    als = ", ".join(f'"{x}"' for x in aliases)
    note = NOTES.get(r["id"])
    note_js = ""
    if note:
        note_js = f',\n    notes: {{ native: "{esc(note[0])}", en: "{esc(note[1])}" }}'
    out.append(f'''  {{
    id: "{r["id"]}",
    aliases: [{als}],
    iso3: "{r["iso3"]}",
    name: {{ native: "{esc(r["native"])}", en: "{esc(r["en"])}" }},
    legislature: {{ native: "{esc(r["legis_native"])}", en: "{esc(r["legis_en"])}" }},
    chamberFocus: {{ native: "{esc(r["chamber"])}", en: "{esc(r["chamber"])}" }},
    system: "{r["system"]}",
    chambers: "{r["chambers"]}",
    seats: {seats},
    electoral: "{r["electoral"]}",
    pluralism: "{r["pluralism"]}",
    region: "{r["region"]}",
    languages: [{langs}],
    blocs: [{blocs}],
    kit: "{r["kit"]}",
    unMember: {"true" if r["un"] else "false"}{note_js},
  }},''')
out.append("];")
out.append("")
out.append("export const BLOCS: Record<string, { native: string; en: string }> = {")
bloc_names = {
    "nato": ("NATO", "NATO"),
    "eu": ("유럽연합", "European Union"),
    "au": ("아프리카연합", "African Union"),
    "asean": ("ASEAN", "ASEAN"),
    "oas": ("미주기구", "OAS"),
    "al": ("아랍연맹", "Arab League"),
    "brics": ("BRICS", "BRICS"),
    "csto": ("CSTO", "CSTO"),
    "gcc": ("GCC", "GCC"),
    "mercosur": ("메르코수르", "Mercosur"),
    "commonwealth": ("영연방", "Commonwealth"),
    "oecd": ("OECD", "OECD"),
    "g7": ("G7", "G7"),
    "g20": ("G20", "G20"),
    "sco": ("상하이협력기구", "Shanghai Cooperation Organisation"),
    "caricom": ("CARICOM", "CARICOM"),
    "ecowas": ("ECOWAS", "ECOWAS"),
    "sadc": ("SADC", "SADC"),
    "nordic": ("북유럽이사회", "Nordic Council"),
    "fiveeyes": ("파이브 아이즈", "Five Eyes"),
    "aukus": ("AUKUS", "AUKUS"),
    "nam": ("비동맹", "Non-Aligned Movement"),
    "quad": ("쿼드", "Quad"),
    "cptpp": ("CPTPP", "CPTPP"),
    "opec": ("OPEC", "OPEC"),
    "osce": ("OSCE", "OSCE"),
    "celac": ("CELAC", "CELAC"),
    "eaeu": ("유라시아경제연합", "Eurasian Economic Union"),
    "oic": ("이슬람협력기구", "Organisation of Islamic Cooperation"),
    "eac": ("동아프리카공동체", "East African Community"),
    "pacific": ("태평양동맹", "Pacific Alliance"),
    "cplp": ("포르투갈어국공동체", "CPLP"),
    "eea": ("유럽경제지역", "European Economic Area"),
}
for k, (n, e) in bloc_names.items():
    out.append(f'  {k}: {{ native: "{n}", en: "{e}" }},')
out.append("};")
out.append("")
out.append("/** Documented opposing treaty structures — not an enemies list. */")
out.append("export const OPPOSED_BLOCS: [string, string][] = [")
out.append('  ["nato", "csto"],')
out.append("];")
out.append("")
out.append(f"export const ATLAS_COUNT = {len(rows)};")
out.append(f"export const UN_COUNT = {sum(1 for r in rows if r['un'])};")

path = Path("/workspace/src/kept/data/atlas.ts")
path.write_text("\n".join(out) + "\n", encoding="utf-8")
print("wrote", path, "desks", len(rows), "un", sum(1 for r in rows if r["un"]))
print("full", [r["id"] for r in rows if r["kit"]=="full"])
print("identity", [r["id"] for r in rows if r["kit"]=="identity"])
print("dupes skipped — unique", len(rows))
# regions
from collections import Counter
print(Counter(r["region"] for r in rows))
