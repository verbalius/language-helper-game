import type { CallPack } from '../../../../content/native.ts'

export const CALLS: Record<string, CallPack> = {
  courier: {
    title: 'The courier', intro: 'You get a call from an unknown number.',
    turns: [
      ['Hello, good morning! I’ve got a parcel for you. Are you at home?', 'Yes, I’m at home.'],
      ['I’m outside the building. Which floor are you on?', 'Second floor.'],
      ['And which flat?', 'Flat twenty.'],
      ['The lift isn’t working. Can you come out?', 'All right, I’m on my way.'],
      ['That’s a hundred hryvnias. Card or cash?', 'Card, please.'],
      ['Great. I’ll wait for you downstairs!'],
    ],
  },
  restaurant: {
    title: 'A table at a restaurant', intro: 'You’re phoning a restaurant to book a table for four on Saturday.',
    turns: [
      ['Kalyna restaurant, good afternoon!', 'Good afternoon! I want to book a table for Saturday.'],
      ['Certainly. How many of you will there be?', 'There’ll be four of us.'],
      ['For what time?', 'For seven in the evening.'],
      ['At seven there’s only a table on the terrace. Does that suit you?', 'Yes, the terrace is fine.'],
      ['Good. What name is it?', 'It’s Ana.'],
      ['Thank you! We’ll see you on Saturday at seven.'],
    ],
  },
  day: {
    title: 'A chat about the day', intro: 'A friend is calling, just for a chat.',
    turns: [
      ['Hi! So, how’s your day?', 'Good, but there’s a lot of work.'],
      ['Mine’s awful! The bus didn’t come, and I’ve been standing in the rain for a whole hour.', 'Wow! Take a taxi!'],
      ['A taxi’s expensive. Listen, are you having dinner already?', 'Not yet, why?'],
      ['Let’s order a pizza! Will you come to my place?', 'Let’s! What shall I bring?'],
      ['Just bring juice. I’ve got everything else.', 'OK, I’ll buy some juice.'],
      ['Cool! See you soon, then!'],
    ],
  },
  haircut: {
    title: 'Booking a haircut', intro: 'You’re phoning a hairdresser’s to book a haircut.',
    turns: [
      ['Lokon hairdresser’s, good afternoon!', 'Good afternoon! I’d like to book a haircut.'],
      ['Certainly. Which day suits you?', 'Friday, if possible.'],
      ['On Friday there’s a slot at three or at six.', 'Six is better, after work.'],
      ['Would you like it short, or just a trim?', 'Just a trim, not very short.'],
      ['All right. What name shall I put down?', 'It’s Sasha.'],
      ['We’ll see you on Friday at six. A haircut costs three hundred hryvnias.'],
    ],
  },
  clinic: {
    title: 'A doctor’s appointment', intro: 'The clinic is calling about your appointment on Thursday.',
    turns: [
      ['Good afternoon, this is the clinic. You have a doctor’s appointment on Thursday.', 'Good afternoon. Has something happened?'],
      ['Unfortunately, the doctor is ill. Can you come on Friday?', 'Yes, but only in the morning.'],
      ['There’s a slot at nine thirty.', 'Great, that suits me.'],
      ['Good. And what’s hurting?', 'My back has been hurting for a week.'],
      ['I see. Bring your documents and don’t have breakfast.', 'All right, I won’t have breakfast.'],
      ['We’ll see you on Friday. Take care!'],
    ],
  },
  plumber: {
    title: 'The plumber', intro: 'There’s water on the kitchen floor. You’re calling a plumber.',
    turns: [
      ['Hello, how can I help? What’s happened?', 'There’s water on my kitchen floor!'],
      ['Is the water hot or cold?', 'Cold, and there’s a lot of it.'],
      ['First turn off the tap. It’s under the sink.', 'OK, I’m turning it off now.'],
      ['I’ll be there in an hour. What’s your address?', 'Franko Street, number five.'],
      ['It’ll cost five hundred hryvnias. Do you agree?', 'Yes, come quickly!'],
      ['I’m on my way. And don’t switch the kitchen light on!'],
    ],
  },
  tshirt: {
    title: 'Selling a T-shirt', intro: 'You’re selling a T-shirt on a classified ads site. A buyer calls.',
    turns: [
      ['Good afternoon! I’m calling about the T-shirt. Are you still selling it?', 'Yes, I’ve still got it.'],
      ['Great! And what size is it?', 'Forty-six, but it’s a bit big.'],
      ['And what condition is it in? No stains or holes?', 'Like new, it’s only been worn twice.'],
      ['You’re asking two hundred hryvnias. Would you take a hundred and fifty?', 'No, but I’ll let it go for a hundred and seventy.'],
      ['Deal. Will you post it, or shall we meet?', 'Let’s meet tomorrow by the metro instead.'],
      ['All right. Tomorrow at six, then. I’ll pay cash.'],
    ],
  },
  flat: {
    title: 'A flat to rent', intro: 'You’ve seen an advert for a flat and are calling to find out more.',
    turns: [
      ['Hello! Are you calling about the flat?', 'Yes, is it still available?'],
      ['It is. Two rooms, second floor, right by the metro.', 'And how much is it a month?'],
      ['Twelve thousand plus bills.', 'Are the bills high in winter?'],
      ['About three thousand in winter. By the way, do you have any animals?', 'Yes, a small cat.'],
      ['A cat isn’t a problem. When would you like to see it?', 'Could it be tomorrow after six?'],
      ['It’s a deal. I’ll text you the address.'],
    ],
  },
  internet: {
    title: 'Customer support', intro: 'You’ve had no internet since yesterday and are calling the provider.',
    turns: [
      ['Customer support, good afternoon. How can I help?', 'My internet hasn’t worked since yesterday.'],
      ['I see. Have you already switched the router off?', 'Yes, twice. It didn’t help.'],
      ['And what colour is the light: green or red?', 'Red.'],
      ['So the problem is on the line. A technician can come tomorrow between ten and two.', 'Could you be more precise? I work.'],
      ['He’ll ring half an hour before he arrives. Is this your number?', 'Yes, call this number.'],
      ['Great. We apologise for the inconvenience!'],
    ],
  },
  fire: {
    title: 'A forest fire', intro: 'You see a fire in the forest and call the fire service on 101.',
    turns: [
      ['Rescue service, go ahead. What’s happened?', 'The forest is on fire! I can see flames and a lot of smoke.'],
      ['Where exactly? Name the road or the nearest village.', 'By the road, two kilometres from the village.'],
      ['Are there houses or people nearby?', 'There are two houses, but I can’t see any people.'],
      ['Is the wind strong? Which way is the fire going?', 'The wind is strong, the fire is moving towards the houses.'],
      ['The firefighters are already on their way. Are you safe?', 'Yes, I’m already a long way from the fire.'],
      ['Good. Don’t go near the fire, and don’t turn your phone off. Thank you for letting us know!'],
    ],
    lesson: 'In Ukraine the fire service is on 101; in many places 112 works too. Say exactly where it’s burning and whether there are houses or people nearby, and move to a safe place. Don’t try to put out a forest fire yourself.',
  },
  wallet: {
    title: 'Someone found your wallet', intro: 'You lost your wallet this morning. Now a stranger is calling.',
    turns: [
      ['Good afternoon! Have you lost anything today?', 'Yes, my wallet! Have you found it?'],
      ['It was lying on a bench in the park. What colour is it?', 'Black, and my photo is inside.'],
      ['Yes, that’s it. The money and the cards are there.', 'Thank you so much! Where can we meet?'],
      ['I work at the chemist’s opposite the station. I’m here until eight.', 'I’ll be there in twenty minutes.'],
      ['Don’t rush. Just bring some ID.', 'Of course, I’ve got my passport.'],
      ['Great, see you soon!'],
    ],
  },
  interview: {
    title: 'Invitation to an interview', intro: 'You answered a job advert. The company is calling.',
    turns: [
      ['Good afternoon! You sent us your CV. Is this a good time to talk?', 'Yes, I’m listening carefully.'],
      ['Please tell me why you want to change jobs.', 'Because I want to learn new things.'],
      ['I see. And what experience do you have of working with people?', 'Five years in a big hotel.'],
      ['Great. We’d like to meet you next Tuesday.', 'With pleasure. What time?'],
      ['At eleven, at our office. If anything changes, let us know.', 'All right, Tuesday, eleven o’clock.'],
      ['We look forward to seeing you. Have a nice day!'],
    ],
  },
  bank: {
    title: 'A call ‘from the bank’', intro: 'Someone says they’re calling from your bank. Listen carefully.',
    turns: [
      ['Good afternoon, bank security. Someone is trying to take money from your card!', 'That’s odd. Which bank are you from?'],
      ['From your bank! We don’t have much time. Tell me your card number.', 'The bank already knows my number.'],
      ['Then tell me the code that’s just come to you in a message.', 'No, I don’t tell anyone the code.'],
      ['If you don’t tell me, you’ll lose all your money!', 'I’ll ring the bank.'],
      ['Don’t hang up! Hello? Hello!'],
    ],
    lesson: 'That was a scam. A bank never asks for your card number or for codes over the phone. Hang up and ring the number on the back of your card.',
  },
}
