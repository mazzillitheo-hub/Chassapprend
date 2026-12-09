/* Reconnaître les empreintes : un schéma d’empreinte à l’échelle, 4 animaux proposés, puis « peut-on le chasser ? »
   (même déroulé que la reconnaissance des animaux). Identifiants permanents : faune-traces-NN.
   L’étape « peut-on le chasser ? » réutilise la question de statut de l’espèce (faune-statut-NN, champ sp). */
(function(){
const faune=(window.DATA||[]).find(t=>t.id==='faune');if(!faune)return;
const QT='À quel animal appartient cette empreinte ?';
/* signes de l’empreinte, par nom proposé : rappelés après la réponse, et pour la mauvaise réponse choisie */
const KTX=window.KTX_TRACES={
'Sanglier':['Deux pinces, et juste derrière deux gardes','Gardes bien écartées, plus larges que les pinces','Les gardes marquent presque toujours, même sur sol dur','5 à 8 cm chez l’adulte'],
'Cerf élaphe':['Grande empreinte : 7 à 9 cm','Deux pinces larges aux bouts arrondis','Gardes dans l’axe, souvent absentes : elles ne marquent que sur sol mou ou à la course'],
'Chevreuil':['Petite empreinte : 4 à 5 cm','Pinces fines et pointues, en forme de cœur','Gardes rarement marquées (sol mou ou fuite)'],
'Daim':['Taille moyenne : 5 à 7 cm','Pinces étroites et allongées, plus pointues que chez le cerf','Gardes visibles seulement sur sol mou'],
'Chamois':['Environ 5 à 6 cm','Pinces écartées vers l’avant, en V','Bords des pinces très marqués : sabot adapté au rocher'],
'Renard roux':['4 doigts avec griffes, empreinte ovale d’environ 5 cm','Les 2 doigts avant bien avancés : une croix passe entre les pelotes sans les toucher','Petite pelote centrale'],
'Chien':['Empreinte plus ronde que celle du renard','Doigts plus écartés : la croix touche les pelotes','Griffes épaisses, souvent bien marquées'],
'Loup gris':['Grande empreinte : 8 à 12 cm','4 doigts avec griffes, forme ovale','Doigts avant serrés et avancés'],
'Lynx boréal':['Empreinte ronde, aussi large que longue (7 à 9 cm)','4 doigts, pas de griffes : elles sont rentrées','Grosse pelote centrale à trois lobes à l’arrière'],
'Chat forestier':['Petite empreinte ronde, environ 4 cm','4 doigts, pas de griffes','Pelote centrale à trois lobes'],
'Blaireau':['5 doigts alignés devant une large pelote','Longues griffes bien marquées, surtout à l’avant','Plus large que longue, comme une petite empreinte d’ours'],
'Loutre':['5 doigts en éventail autour d’une pelote','Empreinte ronde, 6 à 7 cm','Palmure entre les doigts, parfois visible'],
'Ragondin':['Empreinte arrière très longue, 10 à 15 cm avec le talon','Doigts longs et écartés','Palmure entre les doigts arrière, pas toujours visible'],
'Castor':['Empreinte arrière très grande, 15 cm et plus','Palmure entre les 5 doigts','Large trace de queue plate'],
'Lièvre':['Groupes de 4 : les 2 longues empreintes arrière devant les 2 petites avant','Contours flous : pieds poilus, pas de pelotes nettes','Grandes empreintes arrière, 6 cm et plus'],
'Lapin de garenne':['Même dessin que le lièvre, en plus petit','Empreintes arrière de 3 à 4 cm (jusqu’à 8 avec le talon)','Contours flous : pieds poilus'],
'Écureuil roux':['Groupes de 4 : les grandes empreintes arrière devant les petites avant','Avant et arrière posées côte à côte, par paires','Longs doigts fins bien séparés'],
'Hérisson':['Toute petite empreinte : 2 à 3 cm','5 doigts écartés, comme une petite main','Petites griffes marquées']};
/* espèce, nom, description, propositions (la 1re est la bonne), explication */
const T=[
['sanglier','Sanglier','Pinces arrondies et gardes écartées qui marquent même sur sol dur : la signature du sanglier. Chez les cervidés, les gardes sont dans l’axe et marquent rarement.',['Cerf élaphe','Chevreuil','Daim'],'Gardes écartées, marquées même sur sol dur : sanglier.'],
['cerf','Cerf élaphe','Grande empreinte de 7 à 9 cm aux pinces larges et arrondies ; les gardes, dans l’axe, ne marquent que sur sol mou ou quand l’animal court.',['Sanglier','Chevreuil','Daim'],'Grande empreinte, gardes dans l’axe : cerf.'],
['brocard','Chevreuil','Petite empreinte de 4 à 5 cm aux pinces fines et pointues, en forme de cœur ; les gardes ne marquent qu’en fuite ou sur sol mou.',['Cerf élaphe','Sanglier','Chamois'],'Petite empreinte pointue en cœur : chevreuil.'],
['daim','Daim','Empreinte de taille moyenne, entre celle du chevreuil et celle du cerf, aux pinces étroites et plus pointues que chez le cerf.',['Cerf élaphe','Chevreuil','Sanglier'],'Taille moyenne, pinces étroites : daim.'],
['chamois','Chamois','Pinces qui s’écartent vers l’avant et bords très marqués : un sabot fait pour s’agripper au rocher.',['Chevreuil','Sanglier','Cerf élaphe'],'Pinces écartées en V, bords marqués : chamois.'],
['renard','Renard roux','Empreinte ovale à 4 doigts griffus ; les doigts avant sont si avancés qu’une croix passe entre les pelotes sans les toucher. La piste est bien droite, pas après pas.',['Chien','Loup gris','Chat forestier'],'Ovale, croix libre entre les pelotes : renard.'],
['loup','Loup gris','Comme une très grande empreinte de chien, de 8 à 12 cm, ovale, aux doigts avant serrés. Les pas sont alignés en ligne droite.',['Chien','Renard roux','Lynx boréal'],'Très grande empreinte ovale à griffes : loup.'],
['lynx','Lynx boréal','Empreinte ronde, aussi large que longue, sans marque de griffes, avec une grosse pelote à trois lobes.',['Loup gris','Chat forestier','Chien'],'Ronde, grande, sans griffes : lynx.'],
['chatforestier','Chat forestier','Petite empreinte ronde sans griffes, avec une pelote à trois lobes : la même que celle d’un chat domestique, en un peu plus grand.',['Renard roux','Lynx boréal','Chien'],'Petite, ronde, sans griffes : un chat.'],
['blaireau','Blaireau','Cinq doigts alignés devant une large pelote, et de longues griffes : on dirait une petite patte d’ours.',['Loutre','Renard roux','Hérisson'],'5 doigts alignés, longues griffes : blaireau.'],
['loutre','Loutre','Cinq doigts en éventail autour d’une pelote, une empreinte ronde, parfois la palmure entre les doigts, au bord de l’eau.',['Ragondin','Blaireau','Renard roux'],'5 doigts en éventail, palmure : loutre.'],
['ragondin','Ragondin','Longues empreintes arrière aux doigts palmés, petites empreintes avant aux doigts fins, souvent avec la trace de la queue qui traîne.',['Loutre','Castor','Blaireau'],'Longs pieds arrière palmés, trace de queue : ragondin.'],
['lievre','Lièvre','Les empreintes vont par quatre : les deux longues des pattes arrière se posent devant les deux petites des pattes avant. Pieds poilus, donc contours flous.',['Lapin de garenne','Écureuil roux','Renard roux'],'Groupes de 4, grandes empreintes arrière devant : lièvre.'],
['lapin','Lapin de garenne','Même dessin que le lièvre, mais en plus petit.',['Lièvre','Écureuil roux','Hérisson'],'Même dessin que le lièvre, en petit : lapin.'],
['ecureuil','Écureuil roux','Groupes de quatre comme le lièvre, mais les pattes avant se posent côte à côte et les longs doigts fins sont bien visibles.',['Lièvre','Lapin de garenne','Hérisson'],'Longs doigts fins, pattes par paires : écureuil.'],
['herisson','Hérisson','Toute petite empreinte à cinq doigts écartés, comme une petite main.',['Écureuil roux','Blaireau','Lapin de garenne'],'5 doigts comme une petite main, 2 à 3 cm : hérisson.']];
const SP=window.SPECIES=window.SPECIES||{};
/* schémas d’empreintes (img/t_*.svg, dessinés pour l’application, à l’échelle) : sch = schéma, lab = nom proposé dans les réponses ;
   chien et castor ne sont pas demandés, mais leur schéma sert à comparer quand on les choisit par erreur, et dans la leçon */
const SCH=[['sanglier','Sanglier','Sus scrofa'],['cerf','Cerf élaphe','Cervus elaphus'],['brocard','Chevreuil','Capreolus capreolus'],['daim','Daim','Dama dama'],['chamois','Chamois','Rupicapra rupicapra'],
 ['renard','Renard roux','Vulpes vulpes'],['chien','Chien','Canis familiaris'],['loup','Loup gris','Canis lupus'],['lynx','Lynx boréal','Lynx lynx'],['chatforestier','Chat forestier','Felis silvestris'],
 ['blaireau','Blaireau','Meles meles'],['loutre','Loutre','Lutra lutra'],['ragondin','Ragondin','Myocastor coypus'],['castor','Castor','Castor fiber'],
 ['lievre','Lièvre','Lepus europaeus'],['lapin','Lapin de garenne','Oryctolagus cuniculus'],['ecureuil','Écureuil roux','Sciurus vulgaris'],['herisson','Hérisson','Erinaceus europaeus']];
SCH.forEach(([k,lab,lat])=>{SP['t_'+k]={n:'Empreinte : '+lab.toLowerCase(),lat,st:'trace',tag:'Schéma d’empreinte',cues:(KTX[lab]||[]).slice(0,2).join(' · '),f:'img/t_'+k+'.svg',w:400,h:300,sch:1,lab}});
const Q=T.filter(r=>SP['t_'+r[0]]&&SP['t_'+r[0]].f).map((r,i)=>({id:'faune-traces-'+String(T.indexOf(r)+1).padStart(2,'0'),img:'t_'+r[0],sp:r[0],q:QT,d:r[2],o:[r[1],...r[3]],a:0,e:r[4],k:KTX[r[1]]}));
const has=k=>!!(SP['t_'+k]&&SP['t_'+k].f);
const g=ks=>'@gal:'+ks.filter(has).map(k=>'t_'+k).join(',');
faune.subs.push({id:'traces',n:'Reconnaître les empreintes',
L:[
'## Lire une empreinte d’ongulé',
'Sanglier, cerf, chevreuil, daim et chamois marchent sur deux grands doigts, les pinces. Juste derrière, deux petits doigts, les gardes (ou ergots), marquent ou non selon l’espèce et le sol.',
'- Sanglier : pinces arrondies, gardes bien écartées, plus larges que les pinces, qui marquent presque toujours, même sur sol dur.',
'- Cerf : grande empreinte de 7 à 9 cm ; les gardes sont dans l’axe et ne marquent que sur sol mou ou quand il court.',
'- Chevreuil : petite empreinte de 4 à 5 cm, pinces fines et pointues en forme de cœur.',
'- Daim : entre les deux, pinces étroites et pointues. Chamois : pinces écartées en V, bords très marqués.',
g(['sanglier','cerf','brocard','daim','chamois']),
'## Les carnivores',
'- Renard : empreinte ovale à 4 doigts griffus ; une croix passe entre les pelotes sans les toucher. Chez le chien, plus rond, la croix touche les pelotes.',
'- Loup : comme un très grand chien, 8 à 12 cm, doigts serrés, pas en ligne droite.',
'- Lynx et chat forestier : empreinte ronde, sans griffes, pelote à trois lobes. Le lynx est bien plus grand.',
'- Blaireau : 5 doigts alignés devant une large pelote, longues griffes.',
'- Loutre : 5 doigts en éventail, palmure. Ragondin : longs pieds arrière palmés, trace de queue.',
g(['renard','chien','loup','lynx','chatforestier','blaireau','loutre','ragondin','castor']),
'## Les sauteurs et les petits',
'- Lièvre et lapin : groupes de 4, les deux longues empreintes arrière devant les deux petites avant. Le lièvre est plus grand.',
'- Écureuil : même principe, mais pattes avant côte à côte et longs doigts fins.',
'- Hérisson : 5 doigts comme une petite main, 2 à 3 cm.',
g(['lievre','lapin','ecureuil','herisson']),
'! Une empreinte ne suffit jamais pour tirer : elle dit quels animaux fréquentent les lieux. On ne tire que sur un animal vu et identifié.'],
Q});
})();
