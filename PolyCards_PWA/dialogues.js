// Diálogos do PolyCards. Formato das falas: [índice do falante, texto original, tradução em português].
// Falantes: g = 'f' (voz feminina) ou 'm' (voz masculina).
window.POLYCARDS_TOPICS = { cafe: 'Cafeteria', apresentacoes: 'Apresentações', trabalho: 'Trabalho' };
window.POLYCARDS_DIALOGUES = [
  // ───────── INGLÊS ─────────
  { id: 'en-cafe-1', lang: 'en', topic: 'cafe', title: 'Pedindo um café',
    scenario: 'Um cliente faz o pedido no balcão de uma cafeteria.',
    speakers: [{ n: 'Emma', g: 'f' }, { n: 'Daniel', g: 'm' }],
    lines: [
      [0, 'Hi there! What can I get for you today?', 'Olá! O que posso servir para você hoje?'],
      [1, 'Hi! Can I have a medium latte, please?', 'Oi! Pode ser um latte médio, por favor?'],
      [0, 'Sure. Would you like regular milk or oat milk?', 'Claro. Você prefere leite comum ou de aveia?'],
      [1, 'Oat milk, please. And do you have anything sweet?', 'Leite de aveia, por favor. E vocês têm algo doce?'],
      [0, 'Yes, we have fresh croissants and blueberry muffins.', 'Temos croissants fresquinhos e muffins de mirtilo.'],
      [1, "I'll take a croissant, too. How much is that?", 'Vou levar um croissant também. Quanto fica?'],
      [0, "That's eight fifty in total. For here or to go?", 'Dá oito e cinquenta no total. Para consumir aqui ou para viagem?'],
      [1, 'To go, please. Can I pay by card?', 'Para viagem, por favor. Posso pagar com cartão?'],
      [0, 'Of course. Your latte will be ready in a minute.', 'Claro. Seu latte fica pronto em um minuto.']
    ] },
  { id: 'en-cafe-2', lang: 'en', topic: 'cafe', title: 'Encontro com uma amiga',
    scenario: 'Dois amigos se encontram num café para conversar.',
    speakers: [{ n: 'Sarah', g: 'f' }, { n: 'Mark', g: 'm' }],
    lines: [
      [0, 'Mark! Over here! I got us a table by the window.', 'Mark! Aqui! Peguei uma mesa perto da janela para nós.'],
      [1, "Hey, Sarah! Sorry I'm late. The traffic was terrible.", 'Oi, Sarah! Desculpe o atraso. O trânsito estava terrível.'],
      [0, 'No worries. I just ordered a cappuccino. What are you having?', 'Sem problemas. Acabei de pedir um cappuccino. O que você vai tomar?'],
      [1, "I think I'll try the iced coffee. It's so hot today.", 'Acho que vou experimentar o café gelado. Está muito quente hoje.'],
      [0, "Good idea. Let's share a piece of cheesecake, too.", 'Boa ideia. Vamos dividir uma fatia de cheesecake também.'],
      [1, 'Sounds great. So, how was your weekend?', 'Parece ótimo. Então, como foi seu fim de semana?'],
      [0, 'It was relaxing. I went hiking with my sister.', 'Foi tranquilo. Fui fazer trilha com minha irmã.']
    ] },
  { id: 'en-pres-1', lang: 'en', topic: 'apresentacoes', title: 'Apresentando-se numa conferência',
    scenario: 'Dois profissionais se conhecem antes de uma palestra.',
    speakers: [{ n: 'Laura', g: 'f' }, { n: 'James', g: 'm' }],
    lines: [
      [1, 'Excuse me, is this seat taken?', 'Com licença, este lugar está ocupado?'],
      [0, "No, please sit down. I'm Laura, by the way.", 'Não, pode sentar. Eu sou a Laura, aliás.'],
      [1, "Nice to meet you, Laura. I'm James. What do you do?", 'Prazer, Laura. Eu sou o James. O que você faz?'],
      [0, "I'm a product designer at a software company. And you?", 'Sou designer de produto em uma empresa de software. E você?'],
      [1, "I'm a data analyst. I work for a bank downtown.", 'Sou analista de dados. Trabalho em um banco no centro.'],
      [0, 'That sounds interesting. Are you here for the whole conference?', 'Parece interessante. Você vai ficar a conferência inteira?'],
      [1, "Yes, I'm giving a short talk tomorrow morning.", 'Sim, vou fazer uma palestra curta amanhã de manhã.'],
      [0, "Great! I'll definitely come and listen.", 'Ótimo! Com certeza vou assistir.']
    ] },
  { id: 'en-pres-2', lang: 'en', topic: 'apresentacoes', title: 'Apresentação de resultados',
    scenario: 'Uma profissional apresenta os resultados do trimestre e responde a perguntas.',
    speakers: [{ n: 'Olivia', g: 'f' }, { n: 'Ryan', g: 'm' }],
    lines: [
      [0, "Good morning, everyone. Today I'll present our results for this quarter.", 'Bom dia a todos. Hoje vou apresentar nossos resultados deste trimestre.'],
      [0, 'As you can see on this slide, sales increased by fifteen percent.', 'Como vocês podem ver neste slide, as vendas aumentaram quinze por cento.'],
      [1, 'Sorry to interrupt. What caused the increase?', 'Desculpe interromper. O que causou o aumento?'],
      [0, 'Good question. Mainly the new online campaign we launched in June.', 'Boa pergunta. Principalmente a nova campanha online que lançamos em junho.'],
      [1, 'And do you expect the same growth next quarter?', 'E você espera o mesmo crescimento no próximo trimestre?'],
      [0, 'We hope so, but we need to keep investing in marketing.', 'Esperamos que sim, mas precisamos continuar investindo em marketing.'],
      [1, 'Thank you, that was very clear.', 'Obrigado, ficou muito claro.'],
      [0, "Thanks! Let's move on to the next slide.", 'Obrigada! Vamos passar para o próximo slide.']
    ] },
  { id: 'en-work-1', lang: 'en', topic: 'trabalho', title: 'Ponto de situação do projeto',
    scenario: 'Uma gerente conversa com um colega sobre o andamento do projeto.',
    speakers: [{ n: 'Rachel', g: 'f' }, { n: 'Chris', g: 'm' }],
    lines: [
      [0, "Chris, do you have a minute? I'd like to check on the project.", 'Chris, você tem um minuto? Queria saber como está o projeto.'],
      [1, "Sure. We're mostly on track, but the testing is taking longer than expected.", 'Claro. Estamos quase no prazo, mas os testes estão demorando mais do que o esperado.'],
      [0, 'How much longer do you need?', 'De quanto tempo mais você precisa?'],
      [1, "Probably two more days. I'll send you an update on Thursday.", 'Provavelmente mais dois dias. Mando uma atualização na quinta-feira.'],
      [0, 'That works. Do you need any help from the team?', 'Pode ser. Você precisa de ajuda da equipe?'],
      [1, 'Actually, yes. Could someone review the documentation?', 'Na verdade, sim. Alguém poderia revisar a documentação?'],
      [0, "I'll ask Anna to do it this afternoon.", 'Vou pedir para a Anna fazer isso hoje à tarde.'],
      [1, 'Perfect, thanks.', 'Perfeito, obrigado.']
    ] },
  { id: 'en-work-2', lang: 'en', topic: 'trabalho', title: 'Pedindo férias',
    scenario: 'Uma funcionária combina suas férias com o gerente.',
    speakers: [{ n: 'Anna', g: 'f' }, { n: 'Peter', g: 'm' }],
    lines: [
      [0, 'Hi Peter, can I talk to you about my vacation?', 'Oi, Peter, posso falar com você sobre minhas férias?'],
      [1, 'Of course. When are you planning to go?', 'Claro. Quando você pretende ir?'],
      [0, "I'd like to take the last week of August off.", 'Gostaria de tirar a última semana de agosto.'],
      [1, 'Let me check the calendar. Hmm, that should be fine.', 'Deixe-me ver o calendário. Hmm, isso deve ser possível.'],
      [0, "Great. I'll finish my current tasks before I leave.", 'Ótimo. Vou concluir minhas tarefas atuais antes de sair.'],
      [1, 'Please send me a request by email so I can approve it.', 'Por favor, envie-me um pedido por e-mail para eu aprovar.'],
      [0, 'Will do. Thank you so much!', 'Farei isso. Muito obrigada!']
    ] },

  // ───────── POLONÊS ─────────
  { id: 'pl-cafe-1', lang: 'pl', topic: 'cafe', title: 'Pedindo um café',
    scenario: 'Um cliente faz o pedido numa cafeteria.',
    speakers: [{ n: 'Marta', g: 'f' }, { n: 'Piotr', g: 'm' }],
    lines: [
      [0, 'Dzień dobry! Co podać?', 'Bom dia! O que posso servir?'],
      [1, 'Dzień dobry. Poproszę kawę z mlekiem i szarlotkę.', 'Bom dia. Vou querer um café com leite e uma torta de maçã.'],
      [0, 'Duża czy mała kawa?', 'Café grande ou pequeno?'],
      [1, 'Duża, poproszę. Ile płacę?', 'Grande, por favor. Quanto devo?'],
      [0, 'Razem dwadzieścia cztery złote.', 'No total, vinte e quatro zlotys.'],
      [1, 'Mogę zapłacić kartą?', 'Posso pagar com cartão?'],
      [0, 'Tak, oczywiście. Proszę usiąść, przyniosę zamówienie do stolika.', 'Sim, claro. Pode sentar, levo o pedido até a mesa.'],
      [1, 'Dziękuję bardzo.', 'Muito obrigado.']
    ] },
  { id: 'pl-cafe-2', lang: 'pl', topic: 'cafe', title: 'Encontro com uma amiga',
    scenario: 'Dois amigos se encontram num café.',
    speakers: [{ n: 'Kasia', g: 'f' }, { n: 'Tomek', g: 'm' }],
    lines: [
      [0, 'Cześć, Tomek! Tutaj jestem!', 'Oi, Tomek! Estou aqui!'],
      [1, 'Cześć, Kasiu! Przepraszam za spóźnienie.', 'Oi, Kasia! Desculpe o atraso.'],
      [0, 'Nic się nie stało. Już zamówiłam herbatę.', 'Não foi nada. Já pedi um chá.'],
      [1, 'A ja chyba wezmę kawę i kawałek sernika.', 'E eu acho que vou pedir um café e um pedaço de cheesecake.'],
      [0, 'Dobry pomysł! Tutaj robią najlepszy sernik w mieście.', 'Boa ideia! Aqui fazem o melhor cheesecake da cidade.'],
      [1, 'Opowiadaj, co u ciebie słychać?', 'Conte aí, como vão as coisas?'],
      [0, 'Wszystko dobrze. W weekend byłam w górach z siostrą.', 'Tudo bem. No fim de semana estive nas montanhas com minha irmã.']
    ] },
  { id: 'pl-pres-1', lang: 'pl', topic: 'apresentacoes', title: 'Apresentando-se numa conferência',
    scenario: 'Dois profissionais se conhecem antes de uma palestra (tratamento formal).',
    speakers: [{ n: 'Ewa', g: 'f' }, { n: 'Michał', g: 'm' }],
    lines: [
      [1, 'Przepraszam, czy to miejsce jest wolne?', 'Com licença, este lugar está livre?'],
      [0, 'Tak, proszę siadać. Jestem Ewa.', 'Sim, pode sentar. Eu sou a Ewa.'],
      [1, 'Miło mi, Michał. Czym się pani zajmuje?', 'Prazer, Michał. Com o que a senhora trabalha?'],
      [0, 'Jestem projektantką w firmie programistycznej. A pan?', 'Sou designer em uma empresa de software. E o senhor?'],
      [1, 'Jestem analitykiem danych w banku.', 'Sou analista de dados em um banco.'],
      [0, 'Ciekawe! Zostaje pan na całą konferencję?', 'Interessante! O senhor fica durante toda a conferência?'],
      [1, 'Tak, jutro rano mam krótkie wystąpienie.', 'Sim, amanhã de manhã farei uma apresentação curta.'],
      [0, 'Świetnie, na pewno przyjdę posłuchać.', 'Ótimo, com certeza vou ouvir.']
    ] },
  { id: 'pl-pres-2', lang: 'pl', topic: 'apresentacoes', title: 'Apresentação de resultados',
    scenario: 'Uma profissional apresenta os resultados do trimestre e responde a perguntas.',
    speakers: [{ n: 'Agnieszka', g: 'f' }, { n: 'Paweł', g: 'm' }],
    lines: [
      [0, 'Dzień dobry wszystkim. Dziś przedstawię wyniki z ostatniego kwartału.', 'Bom dia a todos. Hoje apresentarei os resultados do último trimestre.'],
      [0, 'Jak widzicie na tym slajdzie, sprzedaż wzrosła o piętnaście procent.', 'Como vocês veem neste slide, as vendas aumentaram quinze por cento.'],
      [1, 'Przepraszam, że przerywam. Co wpłynęło na ten wzrost?', 'Desculpe interromper. O que influenciou esse aumento?'],
      [0, 'Przede wszystkim nowa kampania internetowa z czerwca.', 'Principalmente a nova campanha na internet de junho.'],
      [1, 'Czy w następnym kwartale spodziewacie się podobnych wyników?', 'No próximo trimestre vocês esperam resultados semelhantes?'],
      [0, 'Mamy taką nadzieję, ale musimy dalej inwestować w marketing.', 'Esperamos que sim, mas precisamos continuar investindo em marketing.'],
      [1, 'Dziękuję, to było bardzo jasne.', 'Obrigado, ficou muito claro.'],
      [0, 'Dziękuję! Przejdźmy do następnego slajdu.', 'Obrigada! Vamos para o próximo slide.']
    ] },
  { id: 'pl-work-1', lang: 'pl', topic: 'trabalho', title: 'Ponto de situação do projeto',
    scenario: 'Uma gerente conversa com um colega sobre o andamento do projeto.',
    speakers: [{ n: 'Joanna', g: 'f' }, { n: 'Krzysztof', g: 'm' }],
    lines: [
      [0, 'Krzysztofie, masz chwilę? Chciałabym zapytać o projekt.', 'Krzysztof, você tem um momento? Queria perguntar sobre o projeto.'],
      [1, 'Jasne. Jesteśmy prawie zgodnie z planem, ale testy trwają dłużej, niż zakładaliśmy.', 'Claro. Estamos quase dentro do cronograma, mas os testes estão demorando mais do que previmos.'],
      [0, 'Ile jeszcze czasu potrzebujesz?', 'De quanto tempo mais você precisa?'],
      [1, 'Pewnie dwa dni. W czwartek wyślę aktualizację.', 'Provavelmente dois dias. Na quinta-feira envio uma atualização.'],
      [0, 'Dobrze. Potrzebujesz pomocy od zespołu?', 'Certo. Você precisa de ajuda da equipe?'],
      [1, 'Tak, ktoś mógłby sprawdzić dokumentację.', 'Sim, alguém poderia revisar a documentação.'],
      [0, 'Poproszę Annę, żeby zrobiła to po południu.', 'Vou pedir à Anna que faça isso à tarde.'],
      [1, 'Super, dziękuję.', 'Ótimo, obrigado.']
    ] },
  { id: 'pl-work-2', lang: 'pl', topic: 'trabalho', title: 'Pedindo férias',
    scenario: 'Uma funcionária combina suas férias com o gerente.',
    speakers: [{ n: 'Anna', g: 'f' }, { n: 'Marek', g: 'm' }],
    lines: [
      [0, 'Cześć, Marku, mogę z tobą porozmawiać o urlopie?', 'Oi, Marek, posso falar com você sobre as férias?'],
      [1, 'Jasne. Na kiedy planujesz wyjazd?', 'Claro. Para quando você planeja viajar?'],
      [0, 'Chciałabym wziąć ostatni tydzień sierpnia.', 'Gostaria de tirar a última semana de agosto.'],
      [1, 'Sprawdzę kalendarz. Wygląda na to, że to możliwe.', 'Vou verificar o calendário. Parece que é possível.'],
      [0, 'Świetnie. Zakończę bieżące zadania przed wyjazdem.', 'Ótimo. Vou concluir as tarefas atuais antes de viajar.'],
      [1, 'Wyślij mi proszę wniosek mailem, żebym mógł go zatwierdzić.', 'Envie-me por favor o pedido por e-mail para eu poder aprová-lo.'],
      [0, 'Dobrze, dziękuję bardzo!', 'Certo, muito obrigada!']
    ] }
];
