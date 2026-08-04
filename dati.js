/* =========================================================================
   DATI DEL SITO — unico file da sostituire a ogni aggiornamento.
   Estratto dai file di stato del progetto. Nessun valore inventato.
   Ultimo aggiornamento: 03/08/2026

   MULTILINGUA — it
   Ogni testo traducibile è avvolto in . Solo l'italiano è obbligatorio.
   Se mancano fr/de si ricade su en; se manca en si ricade su it.
   Per tradurre una voce basta aggiungere gli argomenti: "ciao"
   ========================================================================= */

const DATA = {
  asOf:"3 agosto 2026",
  regime:{name:"Surriscaldamento", mos:0.30, cashMin:0.10},
  capital:{initial:10000, cash:10000, currency:"EUR", invested:0, positions:0, trades:0},

  /* --- Confronto vs benchmark: shadow ETF --------------------------------- */
  benchmark:{
    anchor:"01/07/2026",
    anchorLabel:"30 giugno 2026 (chiusura)",
    capital:10000,
    instrument:{name:"iShares Core S&P 500 UCITS ETF (Acc)", ticker:"SXR8 · Xetra", isin:"IE00B5BMR087", ccy:"EUR"},
    cashNote:"La liquidità è considerata non remunerata. Se il cash verrà spostato su un conto remunerato, il rendimento verrà aggiunto e dichiarato.",
    anchorNav:704.98,
    anchorSpx:7499,
    daily:[
      {d:"30/06",v:704.98},{d:"01/07",v:710.42},{d:"02/07",v:704.54},{d:"03/07",v:706.12},
      {d:"06/07",v:710.36},{d:"07/07",v:705.44},{d:"08/07",v:702.24},{d:"09/07",v:708.80},
      {d:"10/07",v:711.48},{d:"13/07",v:712.88},{d:"14/07",v:710.00},{d:"15/07",v:711.62},
      {d:"16/07",v:711.96},{d:"17/07",v:703.46},{d:"20/07",v:706.24},{d:"21/07",v:707.96},
      {d:"22/07",v:709.42},{d:"23/07",v:700.42},{d:"27/07",v:700.18},{d:"28/07",v:703.06},
      {d:"29/07",v:697.70},{d:"30/07",v:690.52},{d:"31/07",v:696.24}
    ],
    series:[{label:"Luglio 2026", date:"31/07/2026", nav:696.24, spx:7489.72}],
    pending:[],
    source:"Chiusure Xetra in EUR (serie giornaliera SXR8.DE); S&P 500 indice di prezzo in USD per la sola scomposizione. La fonte non espone la seduta del 24/07.",
    note:"L'ETF in EUR incorpora dividendi e cambio: è il rendimento realmente ottenibile. L'indice in USD serve solo a separare l'effetto titoli dall'effetto cambio, ed è un indice di PREZZO — non include i dividendi, quindi sottostima leggermente la componente titoli."
  },

  /* --- MACRO: criteri da processo_macro v2.3 (Modulo A). Le LETTURE dei
     singoli indicatori vivono nel rapporto "Stato del mondo" e vanno inserite
     a ogni run mensile: finche' sono null la tabella dichiara la zona cieca. --- */
  macro:{
    regime:"Surriscaldamento",
    since:"run mensile di luglio 2026",
    mos:0.30, cash:0.10, mosNeutral:0.25,
    firewall:"Il regime modula la prudenza, mai la direzione. Il modulo produce due soli numeri — margine di sicurezza richiesto e liquidità minima — e non è autorizzato a produrre previsioni né a giustificare un acquisto, una vendita o un timing. Nessun contenuto macro può comparire come motivazione in una checklist o nel registro delle decisioni.",
    why:"La classificazione non è un giudizio: è l'esito di una regola scritta prima. Surriscaldamento è il regime in cui gli indicatori recessivi non sono ancora deteriorati (al massimo uno rosso) ma il quadro inflazione e banche centrali non è benigno, con almeno quattro indicatori verdi. In quel caso pretendo uno sconto maggiore non perché preveda una correzione, ma perché in questa configurazione le stime che entrano in un DCF sono meno affidabili.",
    indicators:[
      {n:1,name:"Curva dei tassi 10Y−3M (USA)",kind:"anticipatore",g:"> +0,25%",y:"−0,25% / +0,25%",r:"< −0,25%",src:"Fed H.15",lag:"Giornaliero, nessun ritardo",value:null,ref:null,pub:null},
      {n:2,name:"Spread High Yield (OAS)",kind:"anticipatore",g:"< 4%",y:"4–6%",r:"> 6%",src:"FRED BAMLH0A0HYM2",lag:"Giornaliero, un giorno di ritardo",value:null,ref:null,pub:null},
      {n:3,name:"ISM PMI Manifatturiero",kind:"contesto",g:"> 52",y:"48–52",r:"< 48",src:"ISM",lag:"Mensile, pubblicato il primo giorno lavorativo del mese successivo",value:null,ref:null,pub:null},
      {n:4,name:"ISM PMI Servizi",kind:"contesto",g:"> 52",y:"48–52",r:"< 48",src:"ISM",lag:"Mensile, pubblicato intorno al terzo giorno lavorativo del mese successivo",value:null,ref:null,pub:null},
      {n:5,name:"Sahm Rule",kind:"anticipatore",g:"< 0,3",y:"0,3–0,5",r:"≥ 0,5",src:"FRED SAHMREALTIME",lag:"Mensile, legato al rapporto sull'occupazione: circa 4-5 settimane dalla fine del mese di riferimento",value:null,ref:null,pub:null},
      {n:6,name:"Inflazione core USA (a/a)",kind:"contesto",g:"1,5–3%",y:"3–4% / < 1,5%",r:"> 4%",src:"BLS · FRED CPILFESL",lag:"Mensile, pubblicata intorno alla metà del mese successivo",value:null,ref:null,pub:null},
      {n:7,name:"Direzione Fed e BCE",kind:"contesto",g:"entrambe tagliano o neutrali",y:"almeno una in pausa dopo rialzi",r:"almeno una alza attivamente",src:"comunicati ufficiali",lag:"A evento: cambia solo nelle date di riunione",value:null,ref:null,pub:null},
      {n:8,name:"LEI, variazione 6 mesi annualizzata",kind:"anticipatore",g:"> 0%",y:"0 / −3%",r:"< −3%",src:"Conference Board",lag:"Mensile, pubblicato intorno alla terza settimana del mese successivo",value:null,ref:null,pub:null}
    ],
    table:[
      ["Espansione","Nessun indicatore rosso e almeno 5 verdi","25%","5%"],
      ["Surriscaldamento","Al massimo 1 rosso, ma inflazione o banche centrali non benigne, con almeno 4 verdi","30%","10%"],
      ["Rallentamento","2 o 3 indicatori rossi","35%","15%"],
      ["Contrazione","4 o più rossi, oppure Sahm Rule ≥ 0,5","40%","20%"]
    ],
    change:[
      "Un cambio di regime richiede <b>due letture mensili consecutive</b> nella nuova classificazione: una singola lettura non sposta nulla. È una protezione contro il rimbalzo avanti e indietro fra due regimi.",
      "Unica eccezione, immediata e senza conferma: <b>Sahm Rule pari o superiore a 0,5</b>, che porta direttamente in Contrazione.",
      "In caso di ambiguità fra due regimi si adotta sempre <b>il più prudente</b>.",
      "Il passaggio a Rallentamento richiede 2 o 3 indicatori rossi: oggi ne serve almeno un secondo, confermato il mese successivo."
    ],
    consequences:[
      {t:"ADBE", fv:300, now:210, neutral:225},
      {t:"CPRT", fv:22.10, now:15.50, neutral:16.58}
    ],
    reports:[
      {label:"Luglio 2026", file:"stato_del_mondo_2026-07.pdf",
       note:"Prima edizione del rapporto mensile. Documento informativo: non contiene previsioni né implicazioni operative."}
    ]
  },

  /* --- NOTE: due livelli dichiarati. Il corpo di ogni nota sta in un file
     separato in /note/<slug>.html e non viene mai riscritto. --- */
  notes:{
    /* ⚠ DEMO: metti demo:false (o cancella items) prima di pubblicare sul serio.
       Le sei voci qui sotto sono INVENTATE e servono solo a vedere la sezione popolata. */
    demo:true,
    levels:{
      ricerca:{label:"Nota di ricerca",desc:"Dati propri, metodo dichiarato, almeno una proposizione falsificabile con data di verifica registrata nel registro delle decisioni."},
      osservazione:{label:"Osservazione",desc:"Appunti di lettura: una nota su un bilancio, un grafico, una riflessione di metodo. Barra più bassa, dichiarata."}
    },
    items:[
      {slug:"ammortamenti-hyperscaler", level:"ricerca",
       title:"Vita utile degli asset e qualità degli utili nel ciclo capex dell'intelligenza artificiale",
       abstract:"Quattro società, la stessa classe di beni, ipotesi contabili opposte. Rinormalizzandole su un'ipotesi unica, quanto cambia l'utile dichiarato di ciascuna e cosa implica sul ritorno richiesto dal nuovo capitale.",
       tags:["capex","qualità degli utili","valutazione"], written:"28/07/2026", published:"03/08/2026",
       pred:"Nessuno dei quattro operatori accorcia la vita utile dichiarata per gli apparati di calcolo nel prossimo bilancio annuale; almeno uno la allunga ulteriormente.",
       predDate:"Verificabile: bilanci annuali, gennaio-febbraio 2027"},

      {slug:"concentrazione-clienti", level:"ricerca",
       title:"La soglia del venti per cento: la concentrazione clienti ha una base empirica?",
       abstract:"Un criterio che scarta automaticamente un nome ha un costo. Verifica su un campione di fornitori quotati con un cliente sopra il venti per cento dei ricavi, con i limiti del campione dichiarati.",
       tags:["rischio","metodo"], written:"25/07/2026", published:"03/08/2026",
       pred:"Nei casi in cui la quota del primo cliente è cresciuta per tre anni consecutivi, il margine operativo del fornitore si comprime nei due anni successivi più spesso che nei casi a quota stabile.",
       predDate:"Verificabile: aggiornamento del campione, luglio 2027"},

      {slug:"reverse-dcf-multiplo-compresso", level:"ricerca",
       title:"Quando il multiplo minimo racconta l'opposto di quello che sembra",
       abstract:"Il reverse DCF parte dal prezzo e ricava la crescita implicita. Nei casi in cui quella crescita supera il caso base costruito dal basso, il mercato è più ottimista dell'analista — anche a multipli storicamente depressi.",
       tags:["valutazione","metodo"], written:"20/07/2026", published:"03/08/2026",
       pred:"Su un titolo con multiplo al minimo decennale e crescita implicita superiore al caso base, i dodici mesi successivi mostrano revisioni al ribasso delle stime di consenso, non un recupero del multiplo.",
       predDate:"Verificabile: luglio 2027"},

      {slug:"leasing-operativi", level:"osservazione",
       title:"La riga da cercare: leasing finanziari contro leasing operativi",
       abstract:"Due società con la stessa esposizione economica possono dichiarare investimenti molto diversi a seconda di come strutturano i contratti. Non è irregolare, ma rende la cifra non comparabile.",
       tags:["qualità degli utili","capex"], written:"18/07/2026", published:"03/08/2026"},

      {slug:"pe-minimo-decennale", level:"osservazione",
       title:"Il minimo decennale del multiplo non è uno sconto",
       abstract:"Tre ragioni per cui un rapporto prezzo-utili al minimo storico è informazione sul futuro invece che un'opportunità sul presente. Appunto nato da un errore che stavo per fare.",
       tags:["valutazione","metodo"], written:"22/07/2026", published:"03/08/2026"},

      {slug:"errori-primo-screening", level:"osservazione",
       title:"Tre errori del primo giro di selezione sistematica",
       abstract:"Soglie scambiate per giudizi, troppi fronti aperti, criteri fissati dopo aver guardato i numeri. Nessuno ha prodotto una decisione sbagliata, ed è il momento buono per correggerli.",
       tags:["metodo"], written:"15/07/2026", published:"03/08/2026"}
    ],
    drafts:[
      {title:"Vita utile degli asset e qualità degli utili nel ciclo capex dell'intelligenza artificiale", level:"ricerca",
       q:"Rinormalizzando i quattro hyperscaler sulla stessa ipotesi di vita utile dichiarata nei 10-K, quanto cambia l'utile, l'EPS e il ritorno sul capitale di ciascuno?",
       status:"In lavorazione — estrazione delle note sulla vita utile dai 10-K in corso."}
    ]
  },

  dossier:[
    {
      ticker:"ADBE", name:"Adobe Inc.", country:"USA", ccy:"USD",
      sector:"Tecnologia · Software applicativo",
      date:"12/07/2026", pages:null, pdf:"dossier_ADBE_2026-07.pdf",
      order:"primo dossier integrale del progetto",
      verdict:"INVESTIBILE fino a $210 — oggi aspettare",
      verdictKind:"amber",
      status:"Sorvegliata (lontana)",
      refPrice:223.64, refPriceDate:"10/07/2026", price:250.41, priceDate:"31/07/2026",
      fv:300, maxEntry:210, exit:390, ev:340,
      irr:"~13,8%",
      scenarios:[{k:"Pessimistico",v:186,w:.35},{k:"Base",v:391,w:.45},{k:"Ottimistico",v:491,w:.20}],
      thesis:"Business per il 96% in abbonamento, margine operativo GAAP 36,6% nel FY2025, capitale operativo negativo, moat ampio su Digital Media in lieve restringimento. Il free cash flow al netto delle stock option vale circa 7,9 miliardi di dollari e il buyback ha finalmente prezzi razionali.",
      quality:[
        "96% dei ricavi ricorrenti da abbonamento",
        "Margine operativo GAAP 36,6% (FY2025)",
        "FCF al netto delle stock option ~$7,9 mld",
        "Capitale operativo negativo",
        "Buyback da $25 mld a multipli razionali"
      ],
      bear:[
        "Bypass generativo: i modelli generativi possono aggirare gli strumenti Adobe — argomento senza risposta empirica fino al Q4 FY2026",
        "RPO piatto tra novembre 2025 e maggio 2026: la crescita contrattualizzata non accelera",
        "Doppio vuoto ai vertici: CEO e CFO, con il board in valutazione da marzo"
      ],
      kpi:[
        {k:"Crescita ARR organica a cambi costanti",t:"≥ 10%",s:"grey"},
        {k:"RPO anno su anno vs crescita ricavi",t:"RPO ≥ ricavi",s:"grey"},
        {k:"Margine lordo Digital Media",t:"≥ 94,5%",s:"grey"}
      ],
      prereq:[
        "Trattamento fiscale cash tax Sec. 174 e impegni cloud fuori bilancio — impatto fino a −$40 di fair value",
        "Semrush dentro o fuori dalla base ARR guidata",
        "Ricostruzione TTM sui 10-Q del FY2025"
      ],
      cluster:"AI-disruption — condiviso con WKL, ACN, GOOGL, BKNG. Massimo 2 posizioni sullo stesso fattore.",
      validity:"Dossier valido ~43 giorni: decade alla trimestrale FQ3, attesa a metà settembre 2026.",
      plan:{
        trigger:"≤ $210 (margine di sicurezza 30% su fair value $300). Con regime neutrale: $225.",
        t1:"Gradino 1 — circa il 10-12% del capitale (€1.000-1.200) a $210 o meno.",
        t2:"Gradino 2 — a $170-175 o meno, e solo con tutti i KPI verdi e dossier valido o rinfrescato.",
        dd:"Zone di drawdown dal carico $210: da 0 a −25% fisiologica; da −25% a −40% re-underwriting obbligatorio; oltre −40% o KPI rosso, presunzione di tesi rotta.",
        note:"Rischio emotivo pre-dichiarato: FOMO da sconto (−68% dal massimo storico). Dopo l'acquisto un ulteriore −20/−30% è storicamente normale su questo titolo."
      }
    },
    {
      ticker:"CPRT", name:"Copart, Inc.", country:"USA", ccy:"USD",
      sector:"Industriali · Marketplace di aste veicoli",
      date:"22/07/2026", pages:137, pdf:"dossier_CPRT_2026-07.pdf",
      order:"secondo dossier integrale del progetto",
      verdict:"NON INVESTIBILE ai prezzi correnti — sorvegliare",
      verdictKind:"red",
      status:"Sorvegliata (lontana)",
      refPrice:27.05, refPriceDate:"22/07/2026", price:29.12, priceDate:"31/07/2026",
      fv:22.10, maxEntry:15.50, exit:28.73, ev:22.10,
      irr:"~7,7% dal prezzo corrente · ~20,5% dal massimo di ingresso",
      scenarios:[{k:"Pessimistico",v:16.52,w:.35},{k:"Base",v:23.33,w:.45},{k:"Ottimistico",v:29.11,w:.20}],
      thesis:"Infrastruttura di aste a doppio lato per veicoli sinistrati: ROIC al netto della cassa 30,5%, zero debito, 4,2 miliardi di liquidità, moat fisico fatto di terreni e di una base di compratori esteri che vale il 38,8% delle unità a un premio del 38%. Ma il motore dei volumi è fermo da cinque trimestri.",
      quality:[
        "ROIC al netto della cassa 30,5%",
        "Zero debito, cassa $4,2 mld",
        "Moat fisico: terreni e permessi difficilmente replicabili",
        "Compratori esteri: 38,8% delle unità a premio +38%"
      ],
      bear:[
        "Volumi assicurativi USA negativi da cinque trimestri (−3,0% al netto delle catastrofi nel Q3 FY26): circa due terzi ciclico, un terzo competitivo",
        "Progressive ha spostato volume di salvage verso il concorrente IAA — monopsonio accettato nei fatti, non confutato",
        "Segnale insider senza risposta: il CEO uscente ha venduto 80.000 azioni a $27,55 due settimane dopo le dimissioni, e nessuno ha comprato sul mercato durante il crollo",
        "Indagine DOJ su antiriciclaggio aperta da 32 mesi"
      ],
      kpi:[
        {k:"Volumi assicurativi USA al netto delle catastrofi",t:"≥ 0% per 2 trimestri",s:"red"},
        {k:"Total loss frequency CY2026",t:"≥ 23,5%",s:"amber"},
        {k:"Nessun secondo carrier top-10 verso IAA",t:"nessuna migrazione",s:"amber"}
      ],
      prereq:[
        "Special dividend: voce non confermata, nessun 8-K di luglio su EDGAR",
        "Data della trimestrale FY Q4: non ancora annunciata al 31/07",
        "Compensi del nuovo CEO Adair: proxy attesa in autunno"
      ],
      cluster:"Ciclo del sinistro assicurato auto USA — fattore nuovo, nessuna sovrapposizione con il cluster AI.",
      validity:"Dossier valido ~31 giorni: decade alla trimestrale FY Q4, attesa intorno al 3 settembre 2026.",
      plan:{
        trigger:"≤ $15,50 (margine di sicurezza 30% sul fair value ponderato $22,10). Con regime neutrale: $16,58. Oggi non attivo.",
        t1:"Gradino 1 — circa il 10-12% del capitale (€1.000-1.200) a $15,50 o meno.",
        t2:"Gradino 2 — a $12,50-13,00 o meno, e solo con tutti i KPI verdi e dossier rinfrescato.",
        dd:"Zone di drawdown dal carico $15,50: da 0 a −25% fisiologica; da −25% a −40% re-underwriting obbligatorio; oltre −40% o KPI rosso, presunzione di tesi rotta.",
        note:"Rischio emotivo pre-dichiarato: FOMO da minimo decennale del multiplo. Il P/E è al minimo perché gli utili contengono il 10% di interessi sulla cassa e il motore è fermo: il multiplo basso è la diagnosi, non lo sconto."
      }
    }
  ],

  memo:[
    {t:"SPGI",n:"S&P Global",fv:457,fvr:"$420-495",w:320,p:411.93,d:"+28,7%",
     th:"Duopolio dei rating, royalty sugli indici e dati che i clienti non cambiano; conversione FCF/utile ~118%",
     note:"La più vicina al valore del run; il prezzo è sotto la fascia bassa del fair value. Candidata naturale al prossimo dossier."},
    {t:"ADP",n:"Automatic Data Processing",fv:270,fvr:"$245-295",w:189,p:266.46,d:"+41,0%",
     th:"Payroll mission-critical, retention 92,1%, ROIC ~60%, cinquant'anni di dividendi crescenti",
     note:"P/E prospettico 21,7 contro una media storica di ~27: de-rating raro. Seconda candidata a dossier."},
    {t:"NVR",n:"NVR Inc",fv:6300,fvr:"$5.600-7.000",w:4410,p:6266.58,d:"+42,1%",
     th:"Homebuilder asset-light su opzioni sui lotti; ROE ~40%, cassa netta, −30% di azioni in dieci anni",
     note:"Q2 sotto attese, margine lordo 19,2%. Se i margini tornano ai livelli pre-Covid il fair value scende verso la fascia bassa."},
    {t:"CBOE",n:"Cboe Global Markets",fv:295,fvr:"$270-320",w:207,p:310.23,d:"+49,9%",
     th:"Esclusiva sulle opzioni SPX e sul VIX fino al 2033, rete di liquidità, cassa netta",
     note:"Q2 da record: non capitalizzare il picco. La soglia è calcolata su utili normalizzati."},
    {t:"V",n:"Visa",fv:320,fvr:"$290-350",w:224,p:366.13,d:"+63,4%",
     th:"Rete a quattro parti, margini oltre il 60%, FCF/utile 1,07, −21,6% di azioni",
     note:"Rischio quasi esclusivamente regolatorio e legale. Fattore \"pedaggi della finanza\" condiviso con SPGI e CBOE: massimo 2 slot."},
    {t:"ORLY",n:"O'Reilly Automotive",fv:86,fvr:"$78-95",w:60,p:89.35,d:"+48,9%",
     th:"Aftermarket auto, comparabili mai negativi in dieci anni, −41% di azioni; il moat è la disponibilità del pezzo",
     note:"Patrimonio netto negativo da buyback: struttura scelta, non red flag."},
    {t:"COST",n:"Costco",fv:735,fvr:"$650-820",w:515,p:951.89,d:"+84,8%",
     th:"Economia della membership con rinnovi al 92,2% e flywheel prezzi-membri-volumi",
     note:"47,9 volte gli utili trailing, il 22% sopra il proprio premio storico decennale. Servirebbe un de-rating raro."},
    {t:"FTNT",n:"Fortinet",fv:125,fvr:"$110-140",w:87.50,p:161.95,d:"+85,1%",
     th:"Cybersecurity guidata dal fondatore, ASIC proprietari, cassa netta $3,5 mld, margine operativo 31%",
     note:"Prodotto +52% nel Q2: è il picco del ciclo di refresh, non il run-rate. Rischio key-man senza successione annunciata."},
    {t:"MNST",n:"Monster Beverage",fv:73,fvr:"$68-78",w:51,p:96.38,d:"+89,0%",
     th:"Primo brand energy per quota a valore negli USA, distribuzione del sistema Coca-Cola",
     note:"Margini in compressione rispetto al 2016 e quota relativa erosa da Celsius e Alani. Trimestrale il 6 agosto."},
    {t:"ROST",n:"Ross Stores",fv:182,fvr:"$167-198",w:127,p:251.07,d:"+97,7%",
     th:"Off-price a rotazione rapida, scala di acquisto sulle eccedenze, cassa netta, −20% di azioni",
     note:"+81% in dodici mesi, P/E prospettico 31,8 contro una storia di 20-23. Comparabili +17% nel Q1 sono anomalia, non regime."},
    {t:"AAPL",n:"Apple",fv:220,fvr:"$200-240",w:154,p:308.91,d:"+100,6%",
     th:"Ecosistema con costi di switching estremi, Servizi al 26% dei ricavi con margine 75%, −33,6% di azioni",
     note:"A 34 volte gli utili prospettici sconta un'accelerazione mentre i Servizi rallentano. Successione: Cook lascia a Ternus dal 1° settembre 2026."}
  ],

  tooHard:[
    {t:"FSLR",n:"First Solar",why:"Economics dipendenti da politica industriale e da una tecnologia in evoluzione rapida"},
    {t:"NXT",n:"Nextracker",why:"Ciclo delle utility solari sommato alla dipendenza dalla politica"},
    {t:"IDCC",n:"InterDigital",why:"Ricavi da licensing brevettuale legati a rinnovi e contenziosi imprevedibili"},
    {t:"NBIX",n:"Neurocrine",why:"Concentrazione su un singolo prodotto con patent cliff: profilo binario"},
    {t:"LNTH",n:"Lantheus",why:"Prodotto dominante sotto attacco e dinamiche di rimborso opache"},
    {t:"UTHR",n:"United Therapeutics",why:"Concentrazione terapeutica e scommesse binarie sugli organi manufatti"}
  ],

  scarti:[{
    t:"ANET", n:"Arista Networks", date:"01/08/2026",
    type:"Qualità — criterio obbligatorio violato",
    why:"Nessun cliente deve superare il 20% dei ricavi. Dal 10-K FY2025 Microsoft vale il 26% dei ricavi, in crescita dal 18% in tre anni, e Meta il 16%: insieme il 42%. Il rischio è concentrato esattamente sui due committenti del ciclo di capex sull'AI che il prezzo assume perpetuo.",
    fair:"Il resto del business è eccellente: margine operativo 42,8% in crescita, cassa netta 10,7 miliardi, ricavi in crescita del 26% annuo composto, guidata dal fondatore. Non è un giudizio sul business, è il profilo di rischio che le regole escludono.",
    blackout:"Blackout dodici mesi, fino al 01/08/2027. Rientro anticipato solo se un nuovo 10-K mostra concentrazione stabilmente sotto il 20% per singolo cliente."
  }],

  decisions:[
    {
      date:"12 luglio 2026", ticker:"ADBE", kind:"no",
      action:"Passato — nessun ordine",
      price:"Prezzo $223,64 · fair value operativo $300 · massimo di ingresso $210 · IRR attesa a 5 anni ~13,8%",
      why:"Primo dossier integrale del progetto. La qualità è confermata, ma niente ordine per due ragioni indipendenti che convergono: il prezzo è il 6,5% sopra il massimo di ingresso, quindi il margine di sicurezza del 30% non è soddisfatto e non si sconta; e due argomenti chiave della tesi avversaria — il bypass generativo e l'RPO piatto — restano senza risposta empirica fino al Q4 FY2026.",
      alt:"Considerata e scartata l'idea di comprare comunque perché \"il 6,5% è poco\": il margine di sicurezza del regime non si negozia in corsa, per costituzione. Considerata anche la sostituzione con ACN o WKL: scartata come alternativa secca, recepita come sequenza — i cinque nomi del fattore AI competono per due soli slot e la scelta va fatta tra dossier completi, non tra screener.",
      emo:"Neutro. Rischio dichiarato in anticipo: FOMO da sconto, perché −68% dal massimo storico \"sembra\" un regalo.",
      pred:"Entro il Q4 FY2026 la crescita ARR organica a cambi costanti resta almeno al 9-10%, l'RPO torna a crescere almeno quanto i ricavi, il margine lordo Digital Media resta sopra il 94% e il CEO nominato è un interno senza strategia di rottura. Se tutto questo accade e il prezzo non tocca mai $210, avrò perso il titolo avendo comunque deciso bene. Se l'ARR organica scende sotto l'8% o l'RPO cala per due trimestri, il fair value scende verso $250-260 e il processo mi avrà tenuto fuori da un errore.",
      predDate:"Verificabile: dicembre 2026 (Q4 FY2026)"
    },
    {
      date:"22 luglio 2026", ticker:"CPRT", kind:"no",
      action:"Passato — nessun ordine, per prezzo e per merito",
      price:"Prezzo $27,05 · fair value ponderato $22,10 · massimo di ingresso $15,50 · IRR attesa a 5 anni 7,7% contro un rendimento minimo del 10%",
      why:"Caso diverso da Adobe e va ricordato così: qui il prezzo non è sopra il massimo di ingresso ma sotto il fair value — è sopra lo stesso fair value ponderato, del 22%. Il mercato a $27 sconta una maturità senza declino, uno scenario migliore del nostro caso base: il dossier è più pessimista del mercato. Doppio vincolo convergente: l'aritmetica (IRR sotto la soglia, asimmetria contraria) e il processo (la confutazione della tesi avversaria non è riuscita sui punti chiave).",
      alt:"Scartata l'idea di comprare \"un po'\" perché il titolo è a −57% dal massimo: sopra il fair value non esiste tranche che il processo autorizzi, e il rimbalzo senza svolta dei volumi è un trade, non un investimento. Scartata anche l'ipotesi di buttare il dossier: il lavoro produce un'opzione gratuita fatta di trigger, KPI e protocollo di lettura della trimestrale.",
      emo:"Neutro con una punta di sospetto verso me stesso: il titolo è al minimo decennale di multiplo e il dossier è costato molto lavoro. Entrambe le cose spingono a \"usarlo\" comprando.",
      pred:"Alla trimestrale FY Q4 i volumi assicurativi USA al netto delle catastrofi restano negativi tra il 2 e il 4% su una base di confronto ormai facile, la total loss frequency resta almeno al 23,5%, il buyback prosegue sopra i 400 milioni e il nuovo CEO al primo giro non annuncia rotture. Se invece i volumi tornano positivi per due trimestri, il fair value sale verso $25-26 e la soglia verso $18. Se un secondo carrier top-10 sposta quota verso IAA, il fair value scende a $19-20.",
      predDate:"Verificabile: ~3 settembre 2026 (trimestrale FY Q4)"
    },
    {
      date:"1 agosto 2026", ticker:"ANET", kind:"no",
      action:"Scartata — blackout dodici mesi",
      price:"Prezzo $180,35 · P/E prospettico ~47,6 · fair value grezzo $125-150",
      why:"Violazione di un criterio obbligatorio delle regole: nessun cliente sopra il 20% dei ricavi. Microsoft vale il 26% e Meta il 16%. Il margine di sicurezza negativo è un'aggravante, non la causa: anche a metà prezzo la regola resterebbe violata.",
      alt:"Nessuna alternativa considerata: gli scarti per violazione di criterio obbligatorio non ammettono valutazione discrezionale del prezzo.",
      emo:"Non applicabile — run autonomo di processo, nessuna posizione aperta, nessuna urgenza.",
      pred:"Rientro possibile solo con un nuovo memo dopo il blackout, o prima se un nuovo 10-K mostra concentrazione stabilmente sotto il 20% per singolo cliente.",
      predDate:"Blackout fino al 1 agosto 2027"
    }
  ],

  funnel:[
    {k:"Fonti",t:"Generazione di idee",
     d:"Screener quantitativo, filing 13F dei gestori seguiti, mappa settoriale, segnalazioni. Ogni nome entra in una coda persistente ordinata per qualità apparente."},
    {k:"Stadio 1",t:"Memo rapido",
     d:"Una pagina: test delle tre frasi, perimetro di competenza, tabella qualità a dieci anni, red flag, soglia di risveglio. Esito: promossa, too hard o scartata."},
    {k:"Cancello",t:"Perimetro di competenza",gate:true,
     d:"Se non so spiegare in tre frasi come fa i soldi e perché li farà ancora tra dieci anni, il nome va nella too hard pile e la decisione va a verbale."},
    {k:"Stadio 2",t:"Dossier integrale",
     d:"60-80 pagine: azienda, settore, moat, numeri a dieci anni, management e capital allocation, reverse DCF e tre scenari, tesi avversaria confutata punto per punto, KPI, piano di entrata."},
    {k:"Cancello",t:"Margine di sicurezza",gate:true,
     d:"Fair value ridotto del margine richiesto dal regime macro. Sopra quel prezzo non esiste ordine autorizzato, per nessuna ragione."},
    {k:"Esecuzione",t:"Checklist e cooling",
     d:"Checklist bloccante compilata per iscritto, quarantotto ore di attesa obbligatoria, poi ordine limite. Nessuna sessione di acquisto può partire da un movimento di prezzo intraday."},
    {k:"Dopo",t:"Sorveglianza",
     d:"Trigger di invalidazione con frequenza dichiarata, KPI con soglie numeriche, briefing quotidiano, review trimestrale ancorata alle trimestrali e non al calendario."}
  ],

  quality:[
    ["ROIC medio a 10 anni","superiore al 12% e stabilmente sopra il costo del capitale"],
    ["Margini","stabili o in crescita"],
    ["Free cash flow","positivo in almeno 8 anni su 10"],
    ["Conversione utili in cassa","FCF/utile netto vicino o sopra 1 nel tempo"],
    ["Concentrazione clienti","nessun cliente sopra il 20% dei ricavi"],
    ["Debito netto/EBITDA","inferiore a 2,5"],
    ["Numero di azioni","stabile o in calo; i diluitori seriali sono squalificati"],
    ["Red flag squalificanti","cambio revisore sospetto, restatement, parti correlate rilevanti, turnover anomalo dei CFO"]
  ],

  constraints:[
    ["Posizioni target","6-7 · peso pieno costruito 15% al costo"],
    ["Posizione massima","25% a valore di mercato, raggiungibile solo per apprezzamento"],
    ["Anti-concentrazione","massimo 2 posizioni sullo stesso fattore di rischio dominante"],
    ["Margine di sicurezza","25% base, fino al 40% in contrazione · oggi 30%"],
    ["Liquidità minima","5%, fino al 20% secondo il regime · oggi 10%"],
    ["Universo","USA ed Europa sviluppata, capitalizzazione minima ~2 miliardi"],
    ["Esclusioni secche","banche e assicurazioni; biotech e pharma clinical-stage"],
    ["Orizzonte","5 anni e oltre per posizione"]
  ],

  stati:[
    ["Investibile","Dossier valido da meno di 90 giorni e prezzo sotto il massimo di ingresso","Si può aprire la sessione di acquisto: checklist, cooling di 48 ore, ordine limite"],
    ["Pronta per dossier","Prezzo alla soglia di risveglio o sotto","Si propone di aprire o rinfrescare il dossier. La proposta non parte mai da sola"],
    ["In avvicinamento","Da 0 a 15% sopra la soglia","Sorveglianza quotidiana nel briefing"],
    ["In attesa","Oltre il 15% sopra la soglia","Nessun alert di prezzo; revisione al run di screening o a evento"],
    ["Sorvegliata (lontana)","Oltre il 15% sopra il massimo di ingresso","Solo sorveglianza a evento sui trigger di invalidazione"]
  ],

  skills:[
    ["Analisi fondamentale","Ricostruzione di dieci anni di conti, qualità degli utili, conversione in cassa, ritorni sul capitale al netto della liquidità.","Dossier CPRT: ROIC ex-cassa isolato dalla cassa netta di $4,2 mld"],
    ["Valutazione","Reverse DCF come strumento primario, DCF a tre scenari pesati, multipli storici come sanity check, IRR e asimmetria.","Dossier ADBE: tre scenari 35/45/20 e valore atteso ponderato"],
    ["Tesi avversaria","Costruzione del caso short in isolamento e confutazione punto per punto, con dichiarazione esplicita di ciò che non è stato confutato.","Dossier CPRT: tre argomenti accettati e messi a verbale come non confutati"],
    ["Rischio e sizing","Fattori di rischio dominanti, cluster con tetto di posizioni, zone di drawdown ancorate al carico medio.","Cluster AI: cinque nomi per due soli slot"],
    ["Disciplina di processo","Checklist bloccanti, cooling period, finestra operativa, blackout sugli scarti, coerenza tra file verificata a ogni sessione.","Blackout ANET fino al 01/08/2027"],
    ["Governance della ricerca","Costituzione versionata, procedure operative scritte, registro delle decisioni con previsioni falsificabili e date di verifica.","Regole v1.1 con changelog e motivazione dell'emendamento"]
  ]
};
