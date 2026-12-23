// Reviewed Academy certification banks for Base, Intermediate and Advanced.
// Every final assessment covers 27 level-specific concepts. Correct answers stay server-side;
// the Worker shuffles option order on delivery to avoid positional shortcuts.
export const BASE_CERTIFICATION_VERSION = "base-final-2026-12-v5";

export const BASE_CERTIFICATION_BANK = [
  {
    id:"cert-base-001", conceptId:"knife-system.anatomy.base", critical:false,
    prompt:{en:"Which part is the sharpened boundary of the blade?",it:"Quale parte è il bordo affilato della lama?"},
    options:[
      {id:"a",en:"Spine",it:"Dorso"},
      {id:"b",en:"Bolster",it:"Raccordo"},
      {id:"c",en:"Tang",it:"Codolo"},
      {id:"d",en:"Cutting edge",it:"Tagliente"}
    ], correct:"d"
  },
  {
    id:"cert-base-002", conceptId:"knife-system.tang-bolster-forging.base", critical:false,
    prompt:{en:"What does 'full tang' primarily describe?",it:"Che cosa descrive principalmente «codolo integrale»?"},
    options:[
      {id:"a",en:"Handle construction",it:"Costruzione del manico"},
      {id:"b",en:"Steel hardness",it:"Durezza dell'acciaio"},
      {id:"c",en:"Edge angle",it:"Angolo del filo"},
      {id:"d",en:"Surface finish",it:"Finitura superficiale"}
    ], correct:"a"
  },
  {
    id:"cert-base-003", conceptId:"knife-system.handle-materials.base", critical:false,
    prompt:{en:"What should guide the choice of handle material?",it:"Che cosa dovrebbe guidare la scelta del materiale del manico?"},
    options:[
      {id:"a",en:"The highest density available",it:"La massima densità disponibile"},
      {id:"b",en:"The user's grip, environment and care routine",it:"Impugnatura dell'utilizzatore, ambiente e routine di cura"},
      {id:"c",en:"The most complex visible grain",it:"La venatura visibile più complessa"},
      {id:"d",en:"The lowest weight in every case",it:"Il peso più basso in ogni caso"}
    ], correct:"b"
  },
  {
    id:"cert-base-004", conceptId:"steel-performance.five-dimensions.base", critical:false,
    prompt:{en:"How should you compare two kitchen knife steels?",it:"Come confronteresti due acciai per coltelli da cucina?"},
    options:[
      {id:"a",en:"Compare only the hardness ratings",it:"In base alla sola durezza dichiarata"},
      {id:"b",en:"Compare only their resistance to rust",it:"In base alla sola resistenza alla ruggine"},
      {id:"c",en:"Weigh several properties against the intended use",it:"Valutando più proprietà in funzione dell’uso"},
      {id:"d",en:"Choose the highest carbon content",it:"Preferendo il maggior tenore di carbonio"}
    ], correct:"c"
  },
  {
    id:"cert-base-005", conceptId:"steel-performance.hardness-toughness.base", critical:false,
    prompt:{en:"Which property helps a thin edge resist chipping?",it:"Quale proprietà aiuta un filo sottile a resistere alle scheggiature?"},
    options:[
      {id:"a",en:"Hardness",it:"Durezza"},
      {id:"b",en:"Toughness",it:"Tenacità"},
      {id:"c",en:"Abrasion resistance",it:"Resistenza all’usura"},
      {id:"d",en:"Corrosion resistance",it:"Resistenza alla corrosione"}
    ], correct:"b"
  },
  {
    id:"cert-base-006", conceptId:"steel-performance.retention-corrosion-sharpening.base", critical:false,
    prompt:{en:"What can you expect when sharpening a very wear-resistant steel on a stone?",it:"Quando affili sulla pietra un acciaio molto resistente all’usura, cosa puoi aspettarti?"},
    options:[
      {id:"a",en:"Removing metal may take longer",it:"Può servire più tempo per asportare metallo"},
      {id:"b",en:"The blade becomes tougher as you sharpen",it:"La lama diventa più tenace durante l’affilatura"},
      {id:"c",en:"Sharpening eliminates the risk of rust",it:"L’affilatura elimina il rischio di ruggine"},
      {id:"d",en:"The steel sets its own sharpening angle",it:"L’acciaio determina da solo l’angolo di affilatura"}
    ], correct:"a"
  },
  {
    id:"cert-base-007", conceptId:"metallurgy.alloying.base", critical:false,
    prompt:{en:"Blue #2 and 10Cr15CoMoV are both high-carbon steels. What helps explain their different resistance to rust?",it:"L’Acciaio Blu n. 2 e il 10Cr15CoMoV hanno entrambi molto carbonio. Cosa contribuisce a spiegare la loro diversa resistenza alla ruggine?"},
    options:[
      {id:"a",en:"The amount of chromium available to protect the surface",it:"La quantità di cromo disponibile per proteggere la superficie"},
      {id:"b",en:"The angle used to sharpen the cutting edge",it:"L’angolo con cui è stato affilato il filo della lama"},
      {id:"c",en:"The number of outer layers covering the core",it:"Il numero degli strati esterni che rivestono il nucleo"},
      {id:"d",en:"The length of the flat section of the blade",it:"La lunghezza del tratto diritto del filo"}
    ], correct:"a"
  },
  {
    id:"cert-base-008", conceptId:"metallurgy.heat-treatment-carbides.base", critical:false,
    prompt:{en:"Which process most directly develops the final microstructure of a blade steel?",it:"Quale processo sviluppa più direttamente la microstruttura finale di un acciaio da lama?"},
    options:[
      {id:"a",en:"Final grinding",it:"Molatura finale"},
      {id:"b",en:"Surface polishing",it:"Lucidatura superficiale"},
      {id:"c",en:"Handle assembly",it:"Assemblaggio del manico"},
      {id:"d",en:"Heat treatment",it:"Trattamento termico"}
    ], correct:"d"
  },
  {
    id:"cert-base-009", conceptId:"metallurgy.steelmaking-routes.base", critical:false,
    prompt:{en:"What does powder metallurgy guarantee by itself?",it:"Che cosa garantisce da sola la metallurgia delle polveri?"},
    options:[
      {id:"a",en:"Lowest sharpening effort",it:"Minimo sforzo di affilatura"},
      {id:"b",en:"Best geometry",it:"Migliore geometria"},
      {id:"c",en:"No automatic ranking",it:"Nessuna classifica automatica"},
      {id:"d",en:"Maximum toughness",it:"Tenacità massima"}
    ], correct:"c"
  },
  {
    id:"cert-base-010", conceptId:"damascus.damascus-types.base", critical:false,
    prompt:{en:"In a blade with Damascus cladding, what reaches the cutting edge?",it:"In una lama con rivestimento in Damasco, quale materiale arriva fino al filo?"},
    options:[
      {id:"a",en:"The same alternating layers all the way through",it:"Gli stessi strati alternati lungo tutta la sezione"},
      {id:"b",en:"The steel of the central core",it:"L’acciaio dello strato centrale"},
      {id:"c",en:"A monosteel blade with etched decoration",it:"Una lama monolitica con decorazione incisa"},
      {id:"d",en:"A non-metal insert between the layers",it:"Un inserto non metallico tra gli strati"}
    ], correct:"b"
  },
  {
    id:"cert-base-011", conceptId:"damascus.pattern-vs-performance.base", critical:false,
    prompt:{en:"What can a Damascus-like laser pattern prove?",it:"Che cosa può provare un motivo tipo Damasco realizzato al laser?"},
    options:[
      {id:"a",en:"Higher toughness",it:"Maggiore tenacità"},
      {id:"b",en:"Better heat treatment",it:"Migliore trattamento termico"},
      {id:"c",en:"Surface decoration only",it:"Solo decorazione superficiale"},
      {id:"d",en:"Layered construction",it:"Costruzione stratificata"}
    ], correct:"c"
  },
  {
    id:"cert-base-012", conceptId:"damascus.differential-wear.base", critical:false,
    prompt:{en:"What is a careful description of differential-wear full Damascus?",it:"Qual è una descrizione corretta del Damasco integrale a usura differenziale?"},
    options:[
      {id:"a",en:"It never needs sharpening",it:"Non richiede mai affilatura"},
      {id:"b",en:"It cannot chip",it:"Non può scheggiarsi"},
      {id:"c",en:"It ignores geometry",it:"La geometria non conta"},
      {id:"d",en:"Different layer wear",it:"Usura differente degli strati"}
    ], correct:"d"
  },
  {
    id:"cert-base-013", conceptId:"geometry.edge-bevel.base", critical:false,
    prompt:{en:"Which feature sits immediately beside the apex?",it:"Quale caratteristica si trova immediatamente vicino all'apice?"},
    options:[
      {id:"a",en:"Tang",it:"Codolo"},
      {id:"b",en:"Handle scale",it:"Guancetta"},
      {id:"c",en:"Edge bevel",it:"Bisello del filo"},
      {id:"d",en:"Spine",it:"Dorso"}
    ], correct:"c"
  },
  {
    id:"cert-base-014", conceptId:"geometry.single-double.base", critical:false,
    prompt:{en:"Does double bevel always mean 50/50 symmetry?",it:"Doppio bisello significa sempre simmetria 50/50?"},
    options:[
      {id:"a",en:"Only on carbon steel",it:"Solo sugli acciai al carbonio"},
      {id:"b",en:"No, proportions can differ",it:"No, le proporzioni possono differire"},
      {id:"c",en:"Yes, by definition",it:"Sì, per definizione"},
      {id:"d",en:"Only on forged knives",it:"Solo sui forgiati"}
    ], correct:"b"
  },
  {
    id:"cert-base-015", conceptId:"geometry.section-geometry.base", critical:false,
    prompt:{en:"What most directly contributes to wedging in thick food even when the apex is sharp?",it:"Che cosa contribuisce più direttamente all'effetto cuneo negli alimenti spessi anche quando l'apice è affilato?"},
    options:[
      {id:"a",en:"Thickness behind the edge",it:"Spessore dietro il filo"},
      {id:"b",en:"Blade length",it:"Lunghezza della lama"},
      {id:"c",en:"Final polish",it:"Lucidatura finale"},
      {id:"d",en:"Handle balance",it:"Bilanciamento del manico"}
    ], correct:"a"
  },
  {
    id:"cert-base-016", conceptId:"knife-types.general-purpose.base", critical:false,
    prompt:{en:"The X08E chef’s knife, Santoku and Nakiri have the same steel at the edge. Why does the Nakiri suit straight downward cuts on vegetables?",it:"Lo Chef, il Santoku e il Nakiri X08E hanno lo stesso acciaio sul filo. Perché il Nakiri è adatto al taglio verticale delle verdure?"},
    options:[
      {id:"a",en:"Its core steel has a much higher carbon content",it:"Il nucleo contiene una quantità di carbonio molto più alta"},
      {id:"b",en:"Its outer layers make the cutting edge harder",it:"Gli strati esterni rendono più duro il filo della lama"},
      {id:"c",en:"Its steel is specially treated to resist acidic foods",it:"Il suo acciaio riceve un trattamento speciale per gli alimenti acidi"},
      {id:"d",en:"Its nearly straight edge meets the board evenly",it:"Il filo quasi diritto appoggia uniformemente sul tagliere"}
    ], correct:"d"
  },
  {
    id:"cert-base-017", conceptId:"knife-types.specialist-families.base", critical:false,
    prompt:{en:"What is a deba primarily designed for?",it:"Per che cosa è progettato principalmente un deba?"},
    options:[
      {id:"a",en:"Controlled fish butchery",it:"Lavorazione controllata del pesce"},
      {id:"b",en:"Frozen-food prying",it:"Fare leva su alimenti congelati"},
      {id:"c",en:"Universal bone chopping",it:"Spaccare qualunque osso"},
      {id:"d",en:"Bread slicing",it:"Affettare il pane"}
    ], correct:"a"
  },
  {
    id:"cert-base-018", conceptId:"knife-types.balance-grip.base", critical:false,
    prompt:{en:"Why can the same knife feel differently balanced to two users?",it:"Perché lo stesso coltello può sembrare bilanciato diversamente a due utilizzatori?"},
    options:[
      {id:"a",en:"The blade changes mass in the hand",it:"La lama cambia massa nella mano"},
      {id:"b",en:"They may grip it at different positions",it:"Possono impugnarlo in posizioni diverse"},
      {id:"c",en:"The center of mass physically moves",it:"Il centro di massa si sposta fisicamente"},
      {id:"d",en:"The steel changes density during use",it:"L'acciaio cambia densità durante l'uso"}
    ], correct:"b"
  },
  {
    id:"cert-base-019", conceptId:"technique-safety.cutting-movements.base", critical:true,
    prompt:{en:"Which movement sends the edge forward and down?",it:"Quale movimento porta il filo in avanti e verso il basso?"},
    options:[
      {id:"a",en:"Handle twisting",it:"Torsione del manico"},
      {id:"b",en:"Push cutting",it:"Taglio a spingere"},
      {id:"c",en:"Side scraping",it:"Raschiamento laterale"},
      {id:"d",en:"Prying",it:"Leva"}
    ], correct:"b"
  },
  {
    id:"cert-base-020", conceptId:"technique-safety.workstation-hand.base", critical:true,
    prompt:{en:"What should happen before the first cut?",it:"Che cosa deve avvenire prima del primo taglio?"},
    options:[
      {id:"a",en:"Speed up the stroke",it:"Accelerare il movimento"},
      {id:"b",en:"Wet the board",it:"Bagnare il tagliere"},
      {id:"c",en:"Stable board, food and path",it:"Tagliere, alimento e percorso stabili"},
      {id:"d",en:"Add more force",it:"Aumentare la forza"}
    ], correct:"c"
  },
  {
    id:"cert-base-021", conceptId:"technique-safety.handling-lateral-load.base", critical:true,
    prompt:{en:"A blade binds in dense food. What should you do?",it:"Una lama si blocca in un alimento denso. Che cosa fai?"},
    options:[
      {id:"a",en:"Twist the handle",it:"Torcere il manico"},
      {id:"b",en:"Lever sideways",it:"Fare leva lateralmente"},
      {id:"c",en:"Strike the spine",it:"Colpire il dorso"},
      {id:"d",en:"Withdraw and re-angle",it:"Estrarre e correggere"}
    ], correct:"d"
  },
  {
    id:"cert-base-022", conceptId:"care.boards.base", critical:true,
    prompt:{en:"Which surface should be avoided for routine fine-edge cutting?",it:"Quale superficie va evitata per il taglio quotidiano con filo fine?"},
    options:[
      {id:"a",en:"Suitable wood",it:"Legno adatto"},
      {id:"b",en:"Resilient synthetic",it:"Sintetico resiliente"},
      {id:"c",en:"Purpose-made plastic",it:"Plastica specifica"},
      {id:"d",en:"Glass",it:"Vetro"}
    ], correct:"d"
  },
  {
    id:"cert-base-023", conceptId:"care.wash-dry.base", critical:true,
    prompt:{en:"You just sliced a lemon with a stainless steel knife made of German 1.4116. What should you do to reduce the risk of rust?",it:"Hai tagliato un limone con un coltello in acciaio inossidabile tedesco 1.4116. Cosa fai per ridurre il rischio di ruggine?"},
    options:[
      {id:"a",en:"Hand wash and dry it immediately",it:"Lo lavo a mano e lo asciugo subito"},
      {id:"b",en:"Leave it in water until after dinner",it:"Lo lascio in ammollo fino a dopo cena"},
      {id:"c",en:"Wipe off the juice and wash it tomorrow",it:"Tolgo il succo con un panno e lo lavo domani"},
      {id:"d",en:"Rinse it and put it away wet",it:"Lo sciacquo e lo ripongo ancora bagnato"}
    ], correct:"a"
  },
  {
    id:"cert-base-024", conceptId:"care.storage-inspection.base", critical:true,
    prompt:{en:"Which storage condition is inappropriate?",it:"Quale condizione di conservazione è inappropriata?"},
    options:[
      {id:"a",en:"A dry, fitted wooden sheath",it:"Fodero di legno asciutto e adatto alla lama"},
      {id:"b",en:"An unguarded blade loose among cutlery",it:"Lama scoperta tra le posate nel cassetto"},
      {id:"c",en:"A clean, dry blade guard that fits",it:"Coprilama asciutto della misura giusta"},
      {id:"d",en:"A clean, dry knife block",it:"Ceppo portacoltelli pulito e asciutto"}
    ], correct:"b"
  },
  {
    id:"cert-base-025", conceptId:"sharpening.stone-prep.base", critical:true,
    prompt:{en:"What should you do if the stone support moves?",it:"Che cosa fai se il supporto della pietra si muove?"},
    options:[
      {id:"a",en:"Increase pressure",it:"Aumentare la pressione"},
      {id:"b",en:"Sharpen faster",it:"Affilare più velocemente"},
      {id:"c",en:"Use a finer grit",it:"Usare una grana più fine"},
      {id:"d",en:"Stop and stabilize it",it:"Fermarsi e stabilizzarlo"}
    ], correct:"d"
  },
  {
    id:"cert-base-026", conceptId:"sharpening.contact-coverage.base", critical:true,
    prompt:{en:"What does the marker method show?",it:"Che cosa mostra il metodo del pennarello?"},
    options:[
      {id:"a",en:"Edge-bevel contact",it:"Contatto del bisello"},
      {id:"b",en:"Exact HRC",it:"HRC esatto"},
      {id:"c",en:"Steel composition",it:"Composizione dell'acciaio"},
      {id:"d",en:"Handle density",it:"Densità del manico"}
    ], correct:"a"
  },
  {
    id:"cert-base-027", conceptId:"sharpening.burr-finish.base", critical:true,
    prompt:{en:"What is the correct burr target?",it:"Qual è l'obiettivo corretto per la bava?"},
    options:[
      {id:"a",en:"Left attached to the edge",it:"Lasciata attaccata al filo"},
      {id:"b",en:"Small, continuous and removable",it:"Piccola, continua e rimovibile"},
      {id:"c",en:"As large as possible",it:"Più grande possibile"},
      {id:"d",en:"Only at the middle",it:"Solo al centro"}
    ], correct:"b"
  }
];

export const INTERMEDIATE_CERTIFICATION_VERSION = "intermediate-final-2026-12-v3";
export const ADVANCED_CERTIFICATION_VERSION = "advanced-final-2026-12-v3";

export const INTERMEDIATE_CERTIFICATION_BANK = [
  {
    id: "cert-intermediate-001",
    conceptId: "knife-system.integrated.intermediate",
    critical: false,
    prompt: {
      en: "What is the most defensible reason to prefer forging in a particular knife design?",
      it: "Qual è la ragione più difendibile per preferire la forgiatura in un determinato progetto di coltello?"
    },
    options: [
      {
        id: "a",
        en: "It guarantees superior heat treatment",
        it: "Garantisce un trattamento termico superiore"
      },
      {
        id: "b",
        en: "Redistributing solid steel before finishing",
        it: "Ridistribuire l'acciaio pieno prima della finitura"
      },
      {
        id: "c",
        en: "It always produces a thinner edge",
        it: "Produce sempre un filo più sottile"
      },
      {
        id: "d",
        en: "It makes stock removal unnecessary",
        it: "Rende inutile l'asportazione di materiale"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-intermediate-002",
    conceptId: "knife-system.handle-balance.intermediate",
    critical: false,
    prompt: {
      en: "A customer wants a less blade-heavy feel without changing blade geometry. Which change can help?",
      it: "Un cliente vuole una sensazione meno pesante in punta senza cambiare la geometria della lama. Che cosa può aiutare?"
    },
    options: [
      {
        id: "a",
        en: "A finer edge polish",
        it: "Una lucidatura più fine del filo"
      },
      {
        id: "b",
        en: "A higher blade hardness",
        it: "Una durezza maggiore della lama"
      },
      {
        id: "c",
        en: "More handle-side mass",
        it: "Più massa sul lato del manico"
      },
      {
        id: "d",
        en: "A larger sharpening burr",
        it: "Una bava di affilatura più grande"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-intermediate-003",
    conceptId: "knife-system.manufacturing-route.intermediate",
    critical: false,
    prompt: {
      en: "Which comparison is most useful when judging two different tang constructions?",
      it: "Quale confronto è più utile per giudicare due diverse costruzioni del codolo?"
    },
    options: [
      {
        id: "a",
        en: "The more prestigious name",
        it: "Il nome più prestigioso"
      },
      {
        id: "b",
        en: "The higher retail price",
        it: "Il prezzo di vendita più alto"
      },
      {
        id: "c",
        en: "The darker handle material",
        it: "Il materiale del manico più scuro"
      },
      {
        id: "d",
        en: "Dimensions, fastening and expected loads",
        it: "Dimensioni, fissaggio e carichi previsti"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-intermediate-004",
    conceptId: "steel-performance.integrated.intermediate",
    critical: false,
    prompt: {
      en: "A cook sharpens often and values quick edge restoration. Which property becomes more important than for a user who never sharpens?",
      it: "Un cuoco affila spesso e apprezza un ripristino rapido del filo. Quale proprietà diventa più importante rispetto a un utilizzatore che non affila mai?"
    },
    options: [
      {
        id: "a",
        en: "Ease of sharpening",
        it: "Facilità di affilatura"
      },
      {
        id: "b",
        en: "Layer count",
        it: "Numero degli strati"
      },
      {
        id: "c",
        en: "Maximum attainable hardness",
        it: "Massima durezza raggiungibile"
      },
      {
        id: "d",
        en: "Handle density",
        it: "Densità del manico"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-intermediate-005",
    conceptId: "steel-performance.failure-modes.intermediate",
    critical: false,
    prompt: {
      en: "Two knives share the same hardness, but one chips more. What else can explain the difference?",
      it: "Due coltelli hanno la stessa durezza, ma uno si scheggia di più. Che cosa può spiegare la differenza?"
    },
    options: [
      {
        id: "a",
        en: "Toughness and edge geometry",
        it: "Tenacità e geometria del filo"
      },
      {
        id: "b",
        en: "Identical hardness forbids any difference",
        it: "La stessa durezza impedisce differenze"
      },
      {
        id: "c",
        en: "Only handle shape",
        it: "Solo la forma del manico"
      },
      {
        id: "d",
        en: "Only surface finish",
        it: "Solo la finitura superficiale"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-intermediate-006",
    conceptId: "steel-performance.maintenance-profile.intermediate",
    critical: false,
    prompt: {
      en: "A cook wants a Bunka with an edge less prone to staining than Blue #2 and easier to sharpen than ZDP-189. Which model fits?",
      it: "Un cuoco cerca un Bunka con filo meno sensibile alle macchie dell’Acciaio Blu n. 2 e più facile da affilare dello ZDP-189. Quale modello proponi?"
    },
    options: [
      {
        id: "a",
        en: "PM8B-QF with a Blue #2 edge",
        it: "PM8B-QF con filo in Acciaio Blu n. 2"
      },
      {
        id: "b",
        en: "X08E-QF with a 12Cr18MoV edge",
        it: "X08E-QF con filo in 12Cr18MoV"
      },
      {
        id: "c",
        en: "X09-QF with a ZDP-189 edge",
        it: "X09-QF con filo in ZDP-189"
      },
      {
        id: "d",
        en: "Any Bunka with a 49-layer blade",
        it: "Un qualsiasi Bunka a 49 strati"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-intermediate-007",
    conceptId: "metallurgy.integrated.intermediate",
    critical: false,
    prompt: {
      en: "You know an alloy's composition but not its heat treatment. What can you reliably predict?",
      it: "Conosci la composizione di una lega ma non il suo trattamento termico. Che cosa puoi prevedere con affidabilità?"
    },
    options: [
      {
        id: "a",
        en: "Only part of its potential behavior",
        it: "Solo parte del comportamento potenziale"
      },
      {
        id: "b",
        en: "Its exact edge retention",
        it: "La sua esatta tenuta del filo"
      },
      {
        id: "c",
        en: "Its exact toughness at the final geometry",
        it: "La sua esatta tenacità nella geometria finale"
      },
      {
        id: "d",
        en: "Its final carbide distribution with certainty",
        it: "La distribuzione finale dei carburi con certezza"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-intermediate-008",
    conceptId: "metallurgy.alloying-carbides.intermediate",
    critical: false,
    prompt: {
      en: "A steel has many hard carbides. What trade-off may become more noticeable?",
      it: "Un acciaio contiene molti carburi duri. Quale compromesso può diventare più evidente?"
    },
    options: [
      {
        id: "a",
        en: "Lower handle stability",
        it: "Minore stabilità del manico"
      },
      {
        id: "b",
        en: "Shorter tang length",
        it: "Codolo più corto"
      },
      {
        id: "c",
        en: "Higher abrasive sharpening effort",
        it: "Maggiore sforzo abrasivo in affilatura"
      },
      {
        id: "d",
        en: "Lower blade height",
        it: "Minore altezza della lama"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-intermediate-009",
    conceptId: "metallurgy.steelmaking-route.intermediate",
    critical: false,
    prompt: {
      en: "What does a powder-metallurgy label not guarantee by itself?",
      it: "Che cosa non garantisce da sola l'etichetta «metallurgia delle polveri»?"
    },
    options: [
      {
        id: "a",
        en: "A different steelmaking route",
        it: "Un processo siderurgico diverso"
      },
      {
        id: "b",
        en: "Atomized feedstock",
        it: "Materia prima atomizzata"
      },
      {
        id: "c",
        en: "More uniform starting material",
        it: "Una struttura iniziale più uniforme"
      },
      {
        id: "d",
        en: "Superior finished-knife performance",
        it: "Prestazioni superiori del coltello finito"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-intermediate-010",
    conceptId: "damascus.integrated.intermediate",
    critical: false,
    prompt: {
      en: "In a core-and-cladding Damascus knife, which component normally dominates edge behavior?",
      it: "In un coltello in Damasco con nucleo e rivestimento, quale componente domina normalmente il comportamento del filo?"
    },
    options: [
      {
        id: "a",
        en: "The outer pattern alone",
        it: "Il solo motivo esterno"
      },
      {
        id: "b",
        en: "The total number of cladding layers",
        it: "Il numero totale degli strati di rivestimento"
      },
      {
        id: "c",
        en: "The etching contrast",
        it: "Il contrasto dell'incisione"
      },
      {
        id: "d",
        en: "The cutting core and its heat treatment",
        it: "Nucleo tagliente e suo trattamento termico"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-intermediate-011",
    conceptId: "damascus.core-cladding.intermediate",
    critical: false,
    prompt: {
      en: "Two Bunka knives both have 49 layers. What would help you assess the risk of rust at the edge after cutting a lemon?",
      it: "Due Bunka hanno 49 strati. Cosa ti aiuta a valutare il rischio di ruggine sul filo dopo il taglio di un limone?"
    },
    options: [
      {
        id: "a",
        en: "Identify the exposed core steel",
        it: "Identificare l’acciaio esposto sul filo"
      },
      {
        id: "b",
        en: "Count the lines along the blade face",
        it: "Contare le linee visibili sui lati della lama"
      },
      {
        id: "c",
        en: "Compare the cladding patterns in detail",
        it: "Confrontare i disegni dei due rivestimenti"
      },
      {
        id: "d",
        en: "Measure the height of the blade",
        it: "Misurare l’altezza delle due lame"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-intermediate-012",
    conceptId: "damascus.pattern-evidence.intermediate",
    critical: false,
    prompt: {
      en: "Which statement needs construction evidence rather than appearance alone?",
      it: "Quale affermazione richiede prove costruttive e non il solo aspetto?"
    },
    options: [
      {
        id: "a",
        en: "The blade has a visible pattern",
        it: "La lama presenta un motivo visibile"
      },
      {
        id: "b",
        en: "The blade contains alternating forged layers",
        it: "La lama contiene strati alternati forgiati"
      },
      {
        id: "c",
        en: "The surface has contrasting tones",
        it: "La superficie ha toni contrastanti"
      },
      {
        id: "d",
        en: "The finish has been etched",
        it: "La finitura è stata incisa"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-intermediate-013",
    conceptId: "geometry.integrated.intermediate",
    critical: false,
    prompt: {
      en: "A knife has a very acute edge bevel but a thick shoulder immediately above it. What behavior is likely?",
      it: "Un coltello ha un bisello del filo molto acuto ma una spalla spessa subito sopra. Quale comportamento è probabile?"
    },
    options: [
      {
        id: "a",
        en: "It must be fragile in every task",
        it: "Deve essere fragile in ogni lavoro"
      },
      {
        id: "b",
        en: "It will track perfectly straight",
        it: "Devierà sempre perfettamente diritto"
      },
      {
        id: "c",
        en: "Early bite followed by deeper wedging",
        it: "Morso iniziale seguito da effetto cuneo"
      },
      {
        id: "d",
        en: "It will cut thick food with no resistance",
        it: "Taglierà gli alimenti spessi senza resistenza"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-intermediate-014",
    conceptId: "geometry.asymmetry.intermediate",
    critical: false,
    prompt: {
      en: "Why can resetting every knife to 50/50 be a mistake?",
      it: "Perché riportare ogni coltello a 50/50 può essere un errore?"
    },
    options: [
      {
        id: "a",
        en: "It always lowers hardness",
        it: "Riduce sempre la durezza"
      },
      {
        id: "b",
        en: "It removes corrosion resistance",
        it: "Elimina la resistenza alla corrosione"
      },
      {
        id: "c",
        en: "It erases design intent",
        it: "Cancella l'intento geometrico"
      },
      {
        id: "d",
        en: "It changes steel composition",
        it: "Cambia la composizione dell'acciaio"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-intermediate-015",
    conceptId: "geometry.thickness-taper.intermediate",
    critical: false,
    prompt: {
      en: "Why can edge angle alone fail to predict cutting resistance?",
      it: "Perché il solo angolo del filo può non prevedere la resistenza al taglio?"
    },
    options: [
      {
        id: "a",
        en: "Only handle material matters",
        it: "Conta soltanto il materiale del manico"
      },
      {
        id: "b",
        en: "Only blade length matters",
        it: "Conta soltanto la lunghezza della lama"
      },
      {
        id: "c",
        en: "Only polish matters",
        it: "Conta soltanto la lucidatura"
      },
      {
        id: "d",
        en: "Blade section also matters",
        it: "Conta anche la sezione della lama"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-intermediate-016",
    conceptId: "knife-types.integrated.intermediate",
    critical: false,
    prompt: {
      en: "A customer has tried handles and compared grip, weight and balance. What comes before comparing steels and selecting a model?",
      it: "Il cliente ha provato i manici e confrontato presa, peso e bilanciamento. Cosa fai prima di confrontare gli acciai e proporre un modello?"
    },
    options: [
      {
        id: "a",
        en: "Choose the model with the highest hardness rating",
        it: "Cerco il modello con il valore di durezza più alto"
      },
      {
        id: "b",
        en: "Compare the layer counts on the blades",
        it: "Confronto il numero di strati dei vari coltelli"
      },
      {
        id: "c",
        en: "Select the steel with the longest edge life",
        it: "Scelgo l’acciaio che mantiene il filo più a lungo"
      },
      {
        id: "d",
        en: "Match the blade profile to food and motion",
        it: "Scelgo la forma in base agli alimenti e ai gesti"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-intermediate-017",
    conceptId: "knife-types.specialist-fit.intermediate",
    critical: false,
    prompt: {
      en: "Why is a long slicer useful for presentation cuts?",
      it: "Perché una lama lunga da affettatura è utile nei tagli di presentazione?"
    },
    options: [
      {
        id: "a",
        en: "It can use more edge in one pass",
        it: "Può usare più filo in una sola passata"
      },
      {
        id: "b",
        en: "It always has softer steel",
        it: "Ha sempre acciaio più morbido"
      },
      {
        id: "c",
        en: "It always has a thicker spine",
        it: "Ha sempre un dorso più spesso"
      },
      {
        id: "d",
        en: "It removes the need for sharpening",
        it: "Elimina la necessità di affilare"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-intermediate-018",
    conceptId: "knife-types.balance-grip.intermediate",
    critical: false,
    prompt: {
      en: "What can a pinch grip change most directly?",
      it: "Che cosa può cambiare più direttamente una presa a pinza?"
    },
    options: [
      {
        id: "a",
        en: "The physical steel hardness",
        it: "La durezza fisica dell'acciaio"
      },
      {
        id: "b",
        en: "Hand leverage",
        it: "Leva percepita dalla mano"
      },
      {
        id: "c",
        en: "The actual center of mass",
        it: "Il centro di massa reale"
      },
      {
        id: "d",
        en: "The blade composition",
        it: "La composizione della lama"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-intermediate-019",
    conceptId: "technique-safety.integrated.intermediate",
    critical: true,
    prompt: {
      en: "A blade binds in dense food. What is the safest technical response?",
      it: "Una lama resta incastrata in un alimento denso. Qual è la risposta tecnica più sicura?"
    },
    options: [
      {
        id: "a",
        en: "Increase lateral leverage until it releases",
        it: "Aumentare la leva laterale finché si libera"
      },
      {
        id: "b",
        en: "Strike the spine while the blade is trapped",
        it: "Colpire il dorso mentre la lama è bloccata"
      },
      {
        id: "c",
        en: "Keep the blade fixed and rotate the handle",
        it: "Tenere ferma la lama e ruotare il manico"
      },
      {
        id: "d",
        en: "Withdraw, stabilize and change angle or tool",
        it: "Estrarre, stabilizzare e cambiare angolo o utensile"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-intermediate-020",
    conceptId: "technique-safety.motion-profile.intermediate",
    critical: true,
    prompt: {
      en: "Why should technique change with blade profile?",
      it: "Perché la tecnica dovrebbe cambiare con il profilo della lama?"
    },
    options: [
      {
        id: "a",
        en: "Profile changes steel composition",
        it: "Il profilo cambia la composizione dell'acciaio"
      },
      {
        id: "b",
        en: "Profile changes handle density",
        it: "Il profilo cambia la densità del manico"
      },
      {
        id: "c",
        en: "Profile changes edge contact",
        it: "Il profilo cambia il contatto"
      },
      {
        id: "d",
        en: "Profile removes the need for stability",
        it: "Il profilo elimina la necessità di stabilità"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-intermediate-021",
    conceptId: "technique-safety.binding.intermediate",
    critical: true,
    prompt: {
      en: "Why is twisting a bound blade risky?",
      it: "Perché torcere una lama incastrata è rischioso?"
    },
    options: [
      {
        id: "a",
        en: "It raises corrosion resistance",
        it: "Aumenta la resistenza alla corrosione"
      },
      {
        id: "b",
        en: "It lowers handle density",
        it: "Riduce la densità del manico"
      },
      {
        id: "c",
        en: "It improves food release",
        it: "Migliora il distacco del cibo"
      },
      {
        id: "d",
        en: "Lateral edge stress",
        it: "Stress laterale sul filo"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-intermediate-022",
    conceptId: "care.integrated.intermediate",
    critical: true,
    prompt: {
      en: "A normally suitable cutting board becomes deeply scored and unstable. What should be reassessed?",
      it: "Un tagliere normalmente adatto diventa molto inciso e instabile. Che cosa va rivalutato?"
    },
    options: [
      {
        id: "a",
        en: "Only whether the board material was originally approved",
        it: "Solo se il materiale del tagliere era inizialmente approvato"
      },
      {
        id: "b",
        en: "Hygiene and surface stability",
        it: "Igiene e stabilità della superficie"
      },
      {
        id: "c",
        en: "The knife's heat-treatment schedule",
        it: "Il ciclo di trattamento termico del coltello"
      },
      {
        id: "d",
        en: "The blade's layer count",
        it: "Il numero degli strati della lama"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-intermediate-023",
    conceptId: "care.material-response.intermediate",
    critical: true,
    prompt: {
      en: "You cut a lemon with a clad Blue #2 knife and pause to prepare another ingredient. What protects the exposed edge?",
      it: "Tagli un limone con una lama rivestita con nucleo in Acciaio Blu n. 2. Fai una pausa per preparare altro. Come proteggi il filo esposto?"
    },
    options: [
      {
        id: "a",
        en: "Hand wash and dry the blade immediately",
        it: "Lavo a mano e asciugo subito la lama"
      },
      {
        id: "b",
        en: "Leave the knife on a damp kitchen towel",
        it: "Lascio la lama sopra un panno umido"
      },
      {
        id: "c",
        en: "Wait until dinner is over to wash it",
        it: "Aspetto la fine del pasto per lavare il coltello"
      },
      {
        id: "d",
        en: "Wipe only the cladding and let the edge air dry",
        it: "Asciugo il rivestimento e lascio asciugare il filo all’aria"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-intermediate-024",
    conceptId: "care.board-storage.intermediate",
    critical: true,
    prompt: {
      en: "Why can a damp 14C28N blade develop rust inside a guard?",
      it: "Perché una lama in 14C28N riposta umida nel coprilama può arrugginire?"
    },
    options: [
      {
        id: "a",
        en: "The guard reduces the hardness of the edge",
        it: "Il coprilama riduce la durezza del filo"
      },
      {
        id: "b",
        en: "The guard can trap moisture against the blade",
        it: "Il coprilama può trattenere umidità sulla lama"
      },
      {
        id: "c",
        en: "Contact with the guard enlarges the steel’s carbides",
        it: "Il contatto con il coprilama ingrossa i carburi dell’acciaio"
      },
      {
        id: "d",
        en: "The guard pulls chromium out of the steel",
        it: "Il coprilama assorbe il cromo contenuto nell’acciaio"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-intermediate-025",
    conceptId: "sharpening.integrated.intermediate",
    critical: true,
    prompt: {
      en: "When does moving to a finer stone make technical sense?",
      it: "Quando ha senso tecnico passare a una pietra più fine?"
    },
    options: [
      {
        id: "a",
        en: "As soon as the surface looks polished",
        it: "Appena la superficie appare lucida"
      },
      {
        id: "b",
        en: "After reaching the apex and controlling burr",
        it: "Dopo aver raggiunto l'apice e controllato la bava"
      },
      {
        id: "c",
        en: "Before the coarse stone reaches the apex",
        it: "Prima che la pietra grossa raggiunga l'apice"
      },
      {
        id: "d",
        en: "Whenever a larger burr is desired",
        it: "Ogni volta che si desidera una bava più grande"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-intermediate-026",
    conceptId: "sharpening.local-feedback.intermediate",
    critical: true,
    prompt: {
      en: "Why should a curved edge not use one rigid handle angle?",
      it: "Perché una sezione curva non usa un unico angolo rigido del manico?"
    },
    options: [
      {
        id: "a",
        en: "The steel changes composition",
        it: "La composizione dell'acciaio cambia"
      },
      {
        id: "b",
        en: "The stone changes grit",
        it: "La pietra cambia grana"
      },
      {
        id: "c",
        en: "Local bevel contact changes along the curve",
        it: "Il contatto locale del bisello cambia lungo la curva"
      },
      {
        id: "d",
        en: "The handle changes mass",
        it: "Il manico cambia massa"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-intermediate-027",
    conceptId: "sharpening.grit-burr.intermediate",
    critical: true,
    prompt: {
      en: "Why can an unfinished edge still look polished?",
      it: "Perché un filo incompleto può comunque apparire lucidato?"
    },
    options: [
      {
        id: "a",
        en: "Polish proves full apexing",
        it: "La lucidatura prova sempre il raggiungimento dell'apice"
      },
      {
        id: "b",
        en: "Polish guarantees deburring",
        it: "La lucidatura garantisce la sbavatura"
      },
      {
        id: "c",
        en: "Polish fixes thick geometry",
        it: "La lucidatura corregge una geometria spessa"
      },
      {
        id: "d",
        en: "A fine stone can polish without apexing",
        it: "Una pietra fine può lucidare senza raggiungere l'apice"
      }
    ],
    correct: "d"
  }
];

export const ADVANCED_CERTIFICATION_BANK = [
  {
    id: "cert-advanced-001",
    conceptId: "knife-system.integrated.advanced",
    critical: false,
    prompt: {
      en: "A very thick bolster is present on a knife. What manufacturing conclusion is justified from appearance alone?",
      it: "Un coltello presenta un raccordo molto spesso. Quale conclusione sul processo produttivo è giustificata dal solo aspetto?"
    },
    options: [
      {
        id: "a",
        en: "It proves the bolster and blade were forged integrally",
        it: "Dimostra che raccordo e lama sono stati forgiati integralmente"
      },
      {
        id: "b",
        en: "No unique route can be inferred",
        it: "Non si può dedurre un processo unico"
      },
      {
        id: "c",
        en: "It proves the knife was cut from thin sheet",
        it: "Dimostra che il coltello è stato ricavato da lamiera sottile"
      },
      {
        id: "d",
        en: "It proves the heat treatment occurred before shaping",
        it: "Dimostra che il trattamento termico è avvenuto prima della sagomatura"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-advanced-002",
    conceptId: "knife-system.load-path.advanced",
    critical: false,
    prompt: {
      en: "A crack starts at a sharp transition near the tang. What concept is most relevant?",
      it: "Una crepa parte da una transizione netta vicino al codolo. Quale concetto è più rilevante?"
    },
    options: [
      {
        id: "a",
        en: "Corrosion resistance",
        it: "Resistenza alla corrosione"
      },
      {
        id: "b",
        en: "Layer count",
        it: "Numero degli strati"
      },
      {
        id: "c",
        en: "Stress concentration",
        it: "Concentrazione di tensione"
      },
      {
        id: "d",
        en: "Food release",
        it: "Distacco del cibo"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-advanced-003",
    conceptId: "knife-system.material-stability.advanced",
    critical: false,
    prompt: {
      en: "Why can stabilized wood behave differently from untreated wood?",
      it: "Perché il legno stabilizzato può comportarsi diversamente dal legno non trattato?"
    },
    options: [
      {
        id: "a",
        en: "It changes blade hardness",
        it: "Cambia la durezza della lama"
      },
      {
        id: "b",
        en: "It removes all maintenance",
        it: "Elimina ogni manutenzione"
      },
      {
        id: "c",
        en: "It fixes tang geometry",
        it: "Corregge la geometria del codolo"
      },
      {
        id: "d",
        en: "Reduced moisture-driven movement",
        it: "Minore movimento da umidità"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-advanced-004",
    conceptId: "steel-performance.integrated.advanced",
    critical: false,
    prompt: {
      en: "Two steels measure the same HRC, yet one edge is more stable at a fine angle. What should be compared next?",
      it: "Due acciai misurano lo stesso HRC, ma un filo è più stabile a un angolo fine. Che cosa va confrontato dopo?"
    },
    options: [
      {
        id: "a",
        en: "Heat treatment, microstructure and geometry",
        it: "Trattamento termico, microstruttura e geometria"
      },
      {
        id: "b",
        en: "Retail price and country of sale",
        it: "Prezzo di vendita e paese di commercializzazione"
      },
      {
        id: "c",
        en: "Only corrosion resistance",
        it: "Solo la resistenza alla corrosione"
      },
      {
        id: "d",
        en: "Only the stamped steel name",
        it: "Solo il nome dell'acciaio stampato"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-advanced-005",
    conceptId: "steel-performance.rolling-chipping.advanced",
    critical: false,
    prompt: {
      en: "The edge gradually loses bite with no folds or chips. What is most consistent?",
      it: "Il filo perde gradualmente mordente senza pieghe o schegge. Che cosa è più coerente?"
    },
    options: [
      {
        id: "a",
        en: "Progressive wear",
        it: "Usura progressiva"
      },
      {
        id: "b",
        en: "Sudden brittle fracture",
        it: "Frattura fragile improvvisa"
      },
      {
        id: "c",
        en: "Handle instability",
        it: "Instabilità del manico"
      },
      {
        id: "d",
        en: "Tang failure",
        it: "Cedimento del codolo"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-advanced-006",
    conceptId: "steel-performance.property-priority.advanced",
    critical: false,
    prompt: {
      en: "When is sacrificing some edge retention rational?",
      it: "Quando è razionale sacrificare parte della tenuta del filo?"
    },
    options: [
      {
        id: "a",
        en: "Whenever hardness is high",
        it: "Ogni volta che la durezza è alta"
      },
      {
        id: "b",
        en: "Reduce the dominant failure risk",
        it: "Ridurre il rischio dominante di cedimento"
      },
      {
        id: "c",
        en: "Whenever the knife is expensive",
        it: "Ogni volta che il coltello è costoso"
      },
      {
        id: "d",
        en: "Whenever the blade is long",
        it: "Ogni volta che la lama è lunga"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-advanced-007",
    conceptId: "metallurgy.integrated.advanced",
    critical: false,
    prompt: {
      en: "Two blades have essentially the same composition but different heat-treatment schedules. What can differ as a result?",
      it: "Due lame hanno sostanzialmente la stessa composizione ma cicli di trattamento termico differenti. Che cosa può cambiare di conseguenza?"
    },
    options: [
      {
        id: "a",
        en: "Phase balance, carbides, toughness and edge stability",
        it: "Fasi, carburi, tenacità e stabilità del filo"
      },
      {
        id: "b",
        en: "Only surface color",
        it: "Solo il colore superficiale"
      },
      {
        id: "c",
        en: "Only total blade mass",
        it: "Solo la massa totale della lama"
      },
      {
        id: "d",
        en: "Only corrosion behavior while every other property stays fixed",
        it: "Solo il comportamento alla corrosione mentre tutte le altre proprietà restano fisse"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-advanced-008",
    conceptId: "metallurgy.heat-treatment-diagnosis.advanced",
    critical: false,
    prompt: {
      en: "Why is one chipped edge not proof of bad heat treatment?",
      it: "Perché una singola scheggiatura non prova un cattivo trattamento termico?"
    },
    options: [
      {
        id: "a",
        en: "Heat treatment never matters",
        it: "Il trattamento termico non conta mai"
      },
      {
        id: "b",
        en: "Chipping proves low hardness",
        it: "La scheggiatura prova bassa durezza"
      },
      {
        id: "c",
        en: "Geometry and use can mimic it",
        it: "Geometria e uso possono imitarlo"
      },
      {
        id: "d",
        en: "All steels chip equally",
        it: "Tutti gli acciai si scheggiano ugualmente"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-advanced-009",
    conceptId: "metallurgy.evidence-boundaries.advanced",
    critical: false,
    prompt: {
      en: "A sample of ZDP-189 with about 20% total chromium measured 8.6% chromium in solution. What can you conclude?",
      it: "In un campione di ZDP-189 con circa il 20% di cromo totale è stato misurato l’8,6% di cromo in soluzione. Cosa puoi concludere?"
    },
    options: [
      {
        id: "a",
        en: "All ZDP-189 blades have exactly 8.6% chromium in solution",
        it: "Tutte le lame in ZDP-189 contengono l’8,6% di cromo in soluzione"
      },
      {
        id: "b",
        en: "The sample contained 8.6% carbon instead of 3%",
        it: "Il campione contiene l’8,6% di carbonio anziché il 3%"
      },
      {
        id: "c",
        en: "All of the nominal chromium was available for passivation",
        it: "Tutto il cromo nominale era disponibile per la passivazione"
      },
      {
        id: "d",
        en: "Some chromium was bound in carbides in that sample",
        it: "In quel campione parte del cromo era legata nei carburi"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-advanced-010",
    conceptId: "damascus.integrated.advanced",
    critical: false,
    prompt: {
      en: "How should the term 'self-sharpening' be interpreted for a full-Damascus differential-wear design?",
      it: "Come va interpretato il termine «autoaffilante» per un Damasco integrale progettato per usura differenziale?"
    },
    options: [
      {
        id: "a",
        en: "As proof that normal sharpening is unnecessary",
        it: "Come prova che la normale affilatura non è necessaria"
      },
      {
        id: "b",
        en: "As proof that chips repair themselves during use",
        it: "Come prova che le scheggiature si riparano durante l'uso"
      },
      {
        id: "c",
        en: "As a guarantee of constant edge angle",
        it: "Come garanzia di un angolo del filo costante"
      },
      {
        id: "d",
        en: "Microscopic bite between sharpenings, not a new apex",
        it: "Mordente microscopico tra le affilature, non un nuovo apice"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-advanced-011",
    conceptId: "damascus.differential-wear.advanced",
    critical: false,
    prompt: {
      en: "Which feature must align with the cutting line for useful layer microtexture?",
      it: "Quale caratteristica deve allinearsi con la linea di taglio per creare microtessitura utile?"
    },
    options: [
      {
        id: "a",
        en: "Layer scale and edge geometry",
        it: "Scala degli strati e geometria del filo"
      },
      {
        id: "b",
        en: "Handle density",
        it: "Densità del manico"
      },
      {
        id: "c",
        en: "Tang length",
        it: "Lunghezza del codolo"
      },
      {
        id: "d",
        en: "Box size",
        it: "Dimensione della scatola"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-advanced-012",
    conceptId: "damascus.self-sharpening-claim.advanced",
    critical: false,
    prompt: {
      en: "Which claim would be misleading?",
      it: "Quale affermazione sarebbe fuorviante?"
    },
    options: [
      {
        id: "a",
        en: "Layer wear can differ",
        it: "Gli strati possono usurarsi diversamente"
      },
      {
        id: "b",
        en: "It never needs sharpening",
        it: "Non richiede mai affilatura"
      },
      {
        id: "c",
        en: "Microtexture may influence slicing",
        it: "La microtessitura può influire sull'affettatura"
      },
      {
        id: "d",
        en: "Geometry still matters",
        it: "La geometria continua a contare"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-advanced-013",
    conceptId: "geometry.integrated.advanced",
    critical: false,
    prompt: {
      en: "Why must thinning be treated as a controlled geometry change rather than a universal improvement?",
      it: "Perché l'assottigliamento va trattato come una modifica geometrica controllata e non come un miglioramento universale?"
    },
    options: [
      {
        id: "a",
        en: "It always increases edge retention",
        it: "Aumenta sempre la tenuta del filo"
      },
      {
        id: "b",
        en: "It can only affect appearance",
        it: "Può influire soltanto sull'aspetto"
      },
      {
        id: "c",
        en: "Better penetration with less structural support",
        it: "Più penetrazione con meno sostegno strutturale"
      },
      {
        id: "d",
        en: "It makes heat treatment irrelevant",
        it: "Rende irrilevante il trattamento termico"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-advanced-014",
    conceptId: "geometry.thinning-repair.advanced",
    critical: false,
    prompt: {
      en: "The user needs a stronger edge angle with no thickness problem. Which operation fits?",
      it: "L'utilizzatore necessita di un angolo del filo più robusto senza problemi di spessore. Quale operazione è adatta?"
    },
    options: [
      {
        id: "a",
        en: "Thinning the whole blade",
        it: "Assottigliare tutta la lama"
      },
      {
        id: "b",
        en: "Handle stabilization",
        it: "Stabilizzare il manico"
      },
      {
        id: "c",
        en: "Reprofiling",
        it: "Riprofilatura"
      },
      {
        id: "d",
        en: "Cladding etching",
        it: "Incidere il rivestimento"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-advanced-015",
    conceptId: "geometry.asymmetry-support.advanced",
    critical: false,
    prompt: {
      en: "An asymmetric knife cuts well and tracks as designed. What should sharpening do?",
      it: "Un coltello asimmetrico taglia bene e devia come previsto. Che cosa deve fare l'affilatura?"
    },
    options: [
      {
        id: "a",
        en: "Force it to 50/50",
        it: "Forzarlo a 50/50"
      },
      {
        id: "b",
        en: "Remove all asymmetry",
        it: "Eliminare ogni asimmetria"
      },
      {
        id: "c",
        en: "Match the handle angle",
        it: "Copiare l'angolo del manico"
      },
      {
        id: "d",
        en: "Preserve the intended asymmetry",
        it: "Preservare l'asimmetria prevista"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-advanced-016",
    conceptId: "knife-types.integrated.advanced",
    critical: false,
    prompt: {
      en: "Two knives solve the task, but one is more agile while the other is more stable through long cuts. What is the advanced recommendation approach?",
      it: "Due coltelli risolvono il lavoro, ma uno è più agile e l'altro più stabile nei tagli lunghi. Qual è l'approccio avanzato alla raccomandazione?"
    },
    options: [
      {
        id: "a",
        en: "Declare the heavier knife universally better",
        it: "Dichiarare universalmente migliore il coltello più pesante"
      },
      {
        id: "b",
        en: "Choose the harder steel regardless of movement",
        it: "Scegliere l'acciaio più duro indipendentemente dal movimento"
      },
      {
        id: "c",
        en: "Use price as the deciding technical variable",
        it: "Usare il prezzo come variabile tecnica decisiva"
      },
      {
        id: "d",
        en: "Match the trade-off to the real workflow",
        it: "Adattare il compromesso al lavoro reale"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-advanced-017",
    conceptId: "knife-types.fatigue-leverage.advanced",
    critical: false,
    prompt: {
      en: "What kind of test best reveals ergonomic fatigue?",
      it: "Quale prova rivela meglio l'affaticamento ergonomico?"
    },
    options: [
      {
        id: "a",
        en: "Repeated realistic prep work",
        it: "Lavoro ripetuto simile alla realtà"
      },
      {
        id: "b",
        en: "A brief static hold only",
        it: "Solo una breve presa statica"
      },
      {
        id: "c",
        en: "A hardness test",
        it: "Una prova di durezza"
      },
      {
        id: "d",
        en: "A corrosion test",
        it: "Una prova di corrosione"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-advanced-018",
    conceptId: "knife-types.recommendation-tradeoff.advanced",
    critical: false,
    prompt: {
      en: "What makes an advanced recommendation defensible?",
      it: "Che cosa rende difendibile una raccomandazione avanzata?"
    },
    options: [
      {
        id: "a",
        en: "A prestige label",
        it: "Un'etichetta di prestigio"
      },
      {
        id: "b",
        en: "Reasoning tied to real work",
        it: "Ragionamento legato al lavoro reale"
      },
      {
        id: "c",
        en: "One hardness number",
        it: "Un solo valore di durezza"
      },
      {
        id: "d",
        en: "A brand slogan",
        it: "Uno slogan del marchio"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-advanced-019",
    conceptId: "technique-safety.integrated.advanced",
    critical: true,
    prompt: {
      en: "A blade repeatedly binds in the same dense ingredient. What should be changed before specifying a tougher steel?",
      it: "Una lama si incastra ripetutamente nello stesso alimento denso. Che cosa va cambiato prima di specificare un acciaio più tenace?"
    },
    options: [
      {
        id: "a",
        en: "Only edge polish",
        it: "Solo la lucidatura del filo"
      },
      {
        id: "b",
        en: "Only handle material",
        it: "Solo il materiale del manico"
      },
      {
        id: "c",
        en: "Only layer count",
        it: "Solo il numero degli strati"
      },
      {
        id: "d",
        en: "Technique, entry angle, support or tool choice",
        it: "Tecnica, angolo d'ingresso, sostegno o utensile"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-advanced-020",
    conceptId: "technique-safety.lateral-load.advanced",
    critical: true,
    prompt: {
      en: "A blade survives slicing but chips when twisted free. What clue is strongest?",
      it: "Una lama resiste nell'affettatura ma si scheggia quando viene torcita per liberarla. Qual è l'indizio più forte?"
    },
    options: [
      {
        id: "a",
        en: "The blade profile",
        it: "Il profilo della lama"
      },
      {
        id: "b",
        en: "The pattern contrast",
        it: "Il contrasto del motivo"
      },
      {
        id: "c",
        en: "Applied load direction",
        it: "Direzione del carico applicato"
      },
      {
        id: "d",
        en: "The box weight",
        it: "Il peso della scatola"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-advanced-021",
    conceptId: "technique-safety.tool-choice.advanced",
    critical: true,
    prompt: {
      en: "A task repeatedly needs levering force. What is the safest conclusion?",
      it: "Un lavoro richiede ripetutamente una forza di leva. Qual è la conclusione più sicura?"
    },
    options: [
      {
        id: "a",
        en: "Make the fine edge thinner",
        it: "Rendere il filo fine ancora più sottile"
      },
      {
        id: "b",
        en: "Twist harder",
        it: "Torcere più forte"
      },
      {
        id: "c",
        en: "Increase polishing grit",
        it: "Aumentare la grana di lucidatura"
      },
      {
        id: "d",
        en: "Use a load-appropriate tool",
        it: "Usare un utensile adatto al carico"
      }
    ],
    correct: "d"
  },
  {
    id: "cert-advanced-022",
    conceptId: "care.integrated.advanced",
    critical: true,
    prompt: {
      en: "A handle becomes loose after repeated humidity changes. What should an advanced diagnosis include?",
      it: "Un manico si allenta dopo ripetute variazioni di umidità. Che cosa deve includere una diagnosi avanzata?"
    },
    options: [
      {
        id: "a",
        en: "Only the blade's HRC",
        it: "Solo l'HRC della lama"
      },
      {
        id: "b",
        en: "Material movement, assembly and humidity cycles",
        it: "Movimento del materiale, assemblaggio e cicli di umidità"
      },
      {
        id: "c",
        en: "Only sharpening frequency",
        it: "Solo la frequenza di affilatura"
      },
      {
        id: "d",
        en: "Only the board hardness",
        it: "Solo la durezza del tagliere"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-advanced-023",
    conceptId: "care.corrosion-forensics.advanced",
    critical: true,
    prompt: {
      en: "An even grey film has formed on Blue #2. Orange spots remain after washing and drying. What would you recommend?",
      it: "Sull’Acciaio Blu n. 2 si è formata una patina grigia uniforme. Dopo il lavaggio e l’asciugatura restano punti arancioni. Cosa consigli?"
    },
    options: [
      {
        id: "a",
        en: "Pause use and send a clear photo to the seller",
        it: "Sospendere l’uso e inviare una foto nitida al rivenditore"
      },
      {
        id: "b",
        en: "Keep using the blade because the grey patina protects it",
        it: "Continuare a usare la lama perché la patina grigia la protegge"
      },
      {
        id: "c",
        en: "Polish the entire blade with a coarse scouring pad",
        it: "Lucidare tutta la lama con una paglietta abrasiva grossolana"
      },
      {
        id: "d",
        en: "Apply a general metal cleaner before checking the finish",
        it: "Applicare un detergente per metalli prima di controllare la finitura"
      }
    ],
    correct: "a"
  },
  {
    id: "cert-advanced-024",
    conceptId: "care.environment-cycle.advanced",
    critical: true,
    prompt: {
      en: "Rust returns only after a knife has been stored in a closed sheath. Which factor should you check first?",
      it: "La ruggine ricompare soltanto dopo aver riposto il coltello nel fodero chiuso. Cosa controlleresti per prima cosa?"
    },
    options: [
      {
        id: "a",
        en: "The surface finish left by the sharpening stone",
        it: "La finitura lasciata dalla pietra sul filo"
      },
      {
        id: "b",
        en: "Moisture trapped inside the sheath",
        it: "L’umidità rimasta nel fodero"
      },
      {
        id: "c",
        en: "The thickness of the steel behind the edge",
        it: "Lo spessore dell’acciaio dietro il filo"
      },
      {
        id: "d",
        en: "The hardness specified for the blade core",
        it: "La durezza dichiarata per il nucleo"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-advanced-025",
    conceptId: "sharpening.integrated.advanced",
    critical: true,
    prompt: {
      en: "What distinguishes chip repair, reprofiling and thinning?",
      it: "Che cosa distingue riparazione di una scheggiatura, riprofilatura e assottigliamento?"
    },
    options: [
      {
        id: "a",
        en: "They are three names for the same sharpening step",
        it: "Sono tre nomi dello stesso passaggio di affilatura"
      },
      {
        id: "b",
        en: "Different regions and different geometric problems",
        it: "Zone diverse per problemi geometrici diversi"
      },
      {
        id: "c",
        en: "They differ only by the stone brand used",
        it: "Differiscono soltanto per la marca della pietra usata"
      },
      {
        id: "d",
        en: "They always require the same final angle",
        it: "Richiedono sempre lo stesso angolo finale"
      }
    ],
    correct: "b"
  },
  {
    id: "cert-advanced-026",
    conceptId: "sharpening.wire-edge.advanced",
    critical: true,
    prompt: {
      en: "Why can immediate sharpness be misleading?",
      it: "Perché l'affilatura immediata può essere fuorviante?"
    },
    options: [
      {
        id: "a",
        en: "Sharpness always predicts retention",
        it: "L'affilatura predice sempre la tenuta"
      },
      {
        id: "b",
        en: "Paper tests measure toughness",
        it: "La carta misura la tenacità"
      },
      {
        id: "c",
        en: "Residual burr fails after brief cutting",
        it: "La bava residua cede dopo poco"
      },
      {
        id: "d",
        en: "Polish guarantees deburring",
        it: "La lucidatura garantisce la sbavatura"
      }
    ],
    correct: "c"
  },
  {
    id: "cert-advanced-027",
    conceptId: "sharpening.intervention.advanced",
    critical: true,
    prompt: {
      en: "Why are reprofiling and thinning different operations?",
      it: "Perché riprofilatura e assottigliamento sono operazioni diverse?"
    },
    options: [
      {
        id: "a",
        en: "They use different brands only",
        it: "Usano soltanto marche diverse"
      },
      {
        id: "b",
        en: "They always use different steels",
        it: "Usano sempre acciai diversi"
      },
      {
        id: "c",
        en: "They change handle construction",
        it: "Cambiano la costruzione del manico"
      },
      {
        id: "d",
        en: "They alter different geometric regions",
        it: "Modificano zone geometriche diverse"
      }
    ],
    correct: "d"
  }
];

export const CERTIFICATION_LEVELS = Object.freeze({
  base: {
    courseId: "xinzuo-academy-base",
    courseLevel: "Base",
    lessonPrefix: "b-",
    modulePrefix: "base-",
    version: BASE_CERTIFICATION_VERSION,
    bank: BASE_CERTIFICATION_BANK
  },
  intermediate: {
    courseId: "xinzuo-academy-intermediate",
    courseLevel: "Intermediate",
    lessonPrefix: "i-",
    modulePrefix: "intermediate-",
    version: INTERMEDIATE_CERTIFICATION_VERSION,
    bank: INTERMEDIATE_CERTIFICATION_BANK
  },
  advanced: {
    courseId: "xinzuo-academy-advanced",
    courseLevel: "Advanced",
    lessonPrefix: "a-",
    modulePrefix: "advanced-",
    version: ADVANCED_CERTIFICATION_VERSION,
    bank: ADVANCED_CERTIFICATION_BANK
  }
});

