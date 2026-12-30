import type { MoreCallPack } from '../../../../content/native.ts'

export const MORE: Record<string, MoreCallPack[]> = {
  courier: [{
    intro: 'The courier is calling, but this time you’re not at home.',
    turns: [
      ['Good afternoon! It’s the courier. I’m at your door, but nobody’s answering.', 'Sorry, I’m at work right now.'],
      ['Could someone take the parcel for you?', 'Yes, my neighbour in flat seven.'],
      ['She’s out too. Shall I bring it tomorrow?', 'Yes, tomorrow after six.'],
      ['I don’t work after six. How about the morning?', 'In the morning I’m at home until nine.'],
      ['Great, I’ll come at eight. Is the parcel paid for?', 'Yes, I paid on the website.'],
      ['See you tomorrow, then. Have a nice day!'],
    ],
  }],
  restaurant: [{
    intro: 'You’ve got a table booked for today, but your plans have changed.',
    turns: [
      ['Vyshnia restaurant, good evening!', 'Good evening! I’d like to change a booking.'],
      ['Certainly. What name is the table under?', 'Maria, for seven o’clock.'],
      ['Yes, I can see it. What would you like to change?', 'There’ll be five of us, not three.'],
      ['For five there’s only a table on the terrace.', 'Isn’t it cold out there?'],
      ['No, we’ll give you blankets. Shall I put you down?', 'Yes, please do.'],
      ['Done. We’ll see you at seven!'],
    ],
  }],
  day: [{
    intro: 'A friend who’s just back from her holiday is calling.',
    turns: [
      ['Hi! I’m back from the seaside!', 'Hi! So, did you like it?'],
      ['I loved it! The water was warm, but a dog ate my flip-flops!', 'Wow! And what did you walk around in?'],
      ['I bought new ones at the market. And what did you do?', 'I worked and studied Ukrainian.'],
      ['Well done! I’ve brought you a present. When shall we meet?', 'How about Saturday, I’m free.'],
      ['Great! Where, then, at our café?', 'Yes, at twelve.'],
      ['Deal! Big hug!'],
    ],
  }],
  haircut: [{
    intro: 'You’ve got a haircut booked, but you need to move it.',
    turns: [
      ['Mriia beauty salon, how can I help?', 'Good afternoon! I’m booked in for tomorrow, but I can’t come.'],
      ['Never mind. What time are you booked for?', 'Half past ten.'],
      ['I’ve found it. Shall I move it to another day?', 'Yes, could it be Wednesday?'],
      ['On Wednesday there’s a slot at two. Does that suit you?', 'Yes, two is great.'],
      ['Just your hair, or your beard too?', 'Just my hair, thanks.'],
      ['I’ve got that: Wednesday, two o’clock. See you then!'],
    ],
  }],
  clinic: [{
    intro: 'You feel unwell and phone the clinic.',
    turns: [
      ['Clinic, good afternoon. What’s troubling you?', 'Good afternoon. I’ve got a temperature and a cough.'],
      ['How long have you been ill?', 'For three days now.'],
      ['Are you taking any medicine?', 'Just tablets for the temperature.'],
      ['The doctor can see you today at five.', 'All right. What should I bring?'],
      ['Just your passport. And please wear a mask.', 'Of course, I’ve got a mask.'],
      ['See you at five. Get well soon!'],
    ],
  }],
  plumber: [{
    intro: 'You’ve got no hot water. The repairman is calling.',
    turns: [
      ['Good afternoon! Did you call for a repairman?', 'Yes, I’ve got no hot water.'],
      ['Is it just you, or the whole building?', 'Just me, the neighbours have water.'],
      ['Have you got a boiler tank or a gas heater?', 'A boiler tank, it’s ten years old.'],
      ['Is the light on it on?', 'No, it isn’t.'],
      ['I see. Unplug it, I’ll be there in an hour.', 'All right, I’m unplugging it now.'],
      ['Great. And don’t touch anything until I’m there!'],
    ],
  }],
  tshirt: [{
    intro: 'You’re selling a T-shirt. Someone looking for a present calls.',
    turns: [
      ['Hello! I saw your T-shirt on the website. Is it really blue?', 'Yes, it’s blue, but a bit darker than in the photo.'],
      ['It’s a present for my son. He’s twelve. Will it fit?', 'I think so, it’s a small size.'],
      ['Is it new or has it been worn?', 'New, with the tag on.'],
      ['Great! How much do you want for it?', 'Two hundred and fifty hryvnias.'],
      ['I’ll take it! Shall we meet by the station?', 'All right, today at seven.'],
      ['Deal. I’ll be in a red jacket!'],
    ],
  }],
  flat: [{
    intro: 'You rent a flat. The landlady is calling.',
    turns: [
      ['Good afternoon, it’s your landlady. Is everything all right?', 'Almost, but the kitchen window won’t close.'],
      ['Oh, again? I’ll send a repairman. When suits you?', 'Any day after five.'],
      ['All right, Monday then. And have you paid the electricity bill?', 'Yes, yesterday.'],
      ['Thank you. One more thing: the neighbours say you’re noisy at night.', 'I’m sorry, it was a birthday.'],
      ['I understand, but after ten it has to be quiet.', 'Of course, it won’t happen again.'],
      ['Agreed. A good flat likes its peace and quiet!'],
    ],
  }],
  internet: [{
    intro: 'Your bill was too high. Your provider is calling you back.',
    turns: [
      ['Good afternoon! You wrote to us about your bill. What’s wrong exactly?', 'It’s twice as much as usual.'],
      ['Let me check. Could you tell me your address, please?', 'Ten Sadova Street.'],
      ['You’ve got the “Cinema” package switched on. Did you order it?', 'No, I never ordered it.'],
      ['I’m sorry, that’s our mistake. We’ll refund you.', 'Thank you. When exactly?'],
      ['Within five days. Anything else?', 'No, that’s all. Goodbye!'],
      ['Thank you for being with us!'],
    ],
  }],
  fire: [{
    intro: 'You see grass burning by a path in the forest and call 101.',
    turns: [
      ['Fire service, go ahead!', 'There’s grass burning in the forest, by the path!'],
      ['Can you see a sign or a number?', 'Yes, it says: “Lake, one kilometre”.'],
      ['Is it a big fire?', 'Not yet, but it’s growing.'],
      ['How many of you are there?', 'There are three of us, and we’re already leaving.'],
      ['That’s right. Move away from the smoke and don’t go back.', 'Understood. I won’t turn my phone off.'],
      ['The engine’s on its way. Thank you for calling!'],
    ],
  }],
  wallet: [{
    intro: 'You left your backpack on the bus. The station is calling.',
    turns: [
      ['Good afternoon, this is the bus station. Did you leave a backpack on the bus?', 'Yes, a green one! Have you got it?'],
      ['We’ve got two green ones. What was inside?', 'A book, a sweater and a bottle of water.'],
      ['Is the book in Portuguese?', 'Yes, that’s mine!'],
      ['Come and get it, then. We’re open until ten.', 'I’ll be there in half an hour.'],
      ['All right. Ticket desk one, ask for Oleksii.', 'Thank you so much, Oleksii!'],
      ['You’re welcome. I’ll be waiting for you!'],
    ],
  }],
  interview: [{
    intro: 'You’ve already had the interview. The company is calling.',
    turns: [
      ['Good afternoon! I’ve got good news: we’d like to offer you the job.', 'Wonderful! I’m very happy.'],
      ['There’s a three-month trial first. Is that all right with you?', 'Yes. And what’s the salary during that time?'],
      ['The same as we agreed. When can you start?', 'From the first of the month.'],
      ['Great. Please send us a copy of your passport.', 'Can I send it by email?'],
      ['Yes, by Friday. If you have any questions, call us.', 'Thank you, I’ll send it today.'],
      ['Welcome to the team, then!'],
    ],
  }],
  bank: [{
    intro: 'A man is calling about a parcel. Listen carefully.',
    turns: [
      ['Good afternoon, this is the post office. Your parcel is being held at customs.', 'What parcel? I haven’t ordered anything.'],
      ['It’s a present from abroad. You just need to pay a hundred hryvnias.', 'And how do I pay?'],
      ['I’ll send you a link, and you enter your card number there.', 'No, I don’t enter my card on links like that.'],
      ['Then the parcel will be destroyed today!', 'I’ll ask at the post office myself.'],
      ['Wait! Nobody there knows anything about it!'],
    ],
  }],
}
