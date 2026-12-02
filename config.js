const WEBAPP_URL = "https://script.google.com/macros/s/AKfycbx7gQR0kDe4og_hTSI0nroUQ88uL6zNIYvV-0Fi9tVPgYd5tAWsDS9T-tZdRWZq1wlkOw/exec";

const EVENT = {
  id: "UFCARABIA",
  titleLine1: "UFC",
  titleLine2: "Arábia Saudita",
  matchupLabel: "Adesanya x Shara Magomedov",
  venue: "Riyadh, Arábia Saudita",
  dateLabel: "5 de dezembro",
  lockTimestamp: "2026-12-05T15:00:00Z", // sábado 05/12, 12h de Brasília (início do preliminar)
  deadlineLabel: "sábado (05/12), 12:00 (horário de Brasília)",
  prizeAmount: "R$30",
  adminPinHash: "a4c42a3f5f7103ddb1042c34864a1bd8e7854308d80ab8b4bf41eb46ad62b3dc",
  // LISTA DE E-MAILS AUTORIZADOS: só quem digitar um desses e-mails na tela de entrada acessa o site.
  // Maiúscula/minúscula não importa. Lista vazia = acesso liberado para todos.
  allowedEmails: [
    "teste@email.com"
  ],
  fights: [
    { id:"f1", title:false, weight:"Peso-Médio (Main Event)", a:{name:"Israel Adesanya", rec:"24-6"}, b:{name:"Shara Magomedov", rec:"17-1"} },
    { id:"f2", title:false, weight:"Meio-Médio (Co-Main)", a:{name:"Ian Machado Garry", rec:"17-2"}, b:{name:"Yaroslav Amosov", rec:"30-1"} },
    { id:"f3", title:false, weight:"Peso-Pena", a:{name:"Luke Riley", rec:"14-0"}, b:{name:"Gabriel Santos", rec:"12-2"} },
    { id:"f4", title:false, weight:"Meio-Médio", a:{name:"Levan Chokheli", rec:"15-3"}, b:{name:"Islam Dulatov", rec:"12-1"} },
    { id:"f5", title:false, weight:"Peso-Leve", a:{name:"Mairon Santos", rec:"17-1"}, b:{name:"Akbar Abdullaev", rec:"14-0"} },
    { id:"f6", title:false, weight:"Meio-Pesado", a:{name:"Ion Cutelaba", rec:"20-12-1"}, b:{name:"Magomed Tuchalov", rec:"7-0"} },
    { id:"f7", title:false, weight:"Meio-Pesado", a:{name:"Uran Satybaldiev", rec:"10-1"}, b:{name:"Ivan Gnizditskiy", rec:"7-0"} },
    { id:"f8", title:false, weight:"Peso-Galo", a:{name:"Abdul Hussein", rec:"16-2"}, b:{name:"Hecher Sosa", rec:"15-1"} },
    { id:"f9", title:false, weight:"Peso-Leve", a:{name:"Mateusz Rębecki", rec:"21-5"}, b:{name:"Elves Brener", rec:"17-6"} },
    { id:"f10", title:false, weight:"Peso-Médio", a:{name:"Matthieu Letho Duclos", rec:"11-3"}, b:{name:"Modestino Rodrigues", rec:"8-1"} },
    { id:"f11", title:false, weight:"Peso-Mosca", a:{name:"Jafel Filho", rec:"17-5"}, b:{name:"Bruno Silva", rec:"15-9-2"} },
    { id:"f12", title:false, weight:"Peso-Galo", a:{name:"Mahammadali Osmanli", rec:"12-2"}, b:{name:"Pavel Andrusca", rec:"9-0"} },
    { id:"f13", title:false, weight:"Peso-Médio", a:{name:"Jun Yong Park", rec:"19-7"}, b:{name:"Marco Tulio", rec:"14-3"} },
    { id:"f14", title:false, weight:"Peso-Médio", a:{name:"Robert Bryczek", rec:"18-8"}, b:{name:"Anvarbek Daniyalbekov", rec:"14-1"} }
  ]
};