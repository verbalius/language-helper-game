import type { CallPack } from '../../../../content/native.ts'

export const CALLS: Record<string, CallPack> = {
  courier: {
    title: 'The courier', intro: 'You get a call from an unknown number.',
    turns: [
      ['Hello, good morning! I’ve got a parcel for you. Are you at home?', 'Yes, I am. You can come.'],
      ['I’m at the door of the building, but the bell isn’t working. Which floor is it?', 'Third floor, on the left.'],
      ['The lift’s broken and the box is heavy. Could you come down?', 'Of course, I’m coming now.'],
      ['I also need your tax number for the invoice.', 'One moment, I’ll get my card.'],
      ['That’s twelve euros fifty. Have you got the right change?', 'I’ve got a twenty.'],
      ['Never mind, I’ve got change. See you in a minute!'],
    ],
  },
  restaurant: {
    title: 'A table at a restaurant', intro: 'You’re phoning a restaurant to book a table for four on Saturday.',
    turns: [
      ['O Pescador restaurant, good afternoon!', 'Good afternoon! I’d like to book a table for Saturday.'],
      ['Certainly. For how many people, and what time?', 'There are four of us, at half past eight.'],
      ['At that time we only have tables on the terrace. Is that all right?', 'If it isn’t cold, that’s fine.'],
      ['There are heaters, don’t worry. Does anyone have any allergies?', 'Yes, one person can’t eat seafood.'],
      ['I’ve noted that. What name is it?', 'It’s Olena.'],
      ['It’s booked: Saturday, half past eight, four people. If you’re running late, please call!'],
    ],
  },
  day: {
    title: 'A friend: how the day went', intro: 'Your friend Marta is calling, just for a chat.',
    turns: [
      ['Hi! So, how was your day?', 'It went well, but I’m tired.'],
      ['Don’t even ask! I missed the bus and got there an hour late.', 'What a pain! And what did your boss say?'],
      ['Nothing, he was stuck in traffic too! Have you had dinner yet?', 'Not yet, I’m going to make a soup.'],
      ['Leave the soup! I’m going to order a pizza. Do you want to come over?', 'I do! Shall I bring something to drink?'],
      ['Just bring the charger I lent you last week.', 'All right, I’ll bring the charger.'],
      ['Great! See you soon then, kisses!'],
    ],
  },
  haircut: {
    title: 'Booking a haircut', intro: 'You’re phoning a hairdresser’s to book a haircut.',
    turns: [
      ['Salão Bela, good morning! How can I help?', 'Good morning! I’d like to book a haircut.'],
      ['Certainly. Is it just a cut, or would you like a wash too?', 'A wash and a cut, please.'],
      ['This week I only have a slot on Friday afternoon. Does that suit you?', 'It does. Could it be at five?'],
      ['Five is already taken, but I’m free at half past five.', 'Half past five is great.'],
      ['And how would you like it cut? Short, or just the ends trimmed?', 'Just trim the ends, I don’t want it very short.'],
      ['It’s booked: Friday at half past five. That’s fifteen euros. See you then!'],
    ],
  },
  clinic: {
    title: 'A doctor’s appointment', intro: 'The clinic is calling about your appointment on Thursday.',
    turns: [
      ['Good morning, this is the clinic. It’s about your appointment on Thursday.', 'Good morning. Is there a problem?'],
      ['Something came up and the doctor won’t be able to come. Can we move it to Monday?', 'Monday’s fine, but only in the morning.'],
      ['In the morning I have quarter past nine or ten to eleven.', 'I’d prefer quarter past nine.'],
      ['Very good. Don’t forget to come on an empty stomach, because of the tests.', 'So I can’t have breakfast?'],
      ['Exactly, only water. And bring the test results from last year.', 'All right, I’ll bring the old results.'],
      ['Perfect. Until Monday, then, and have a good weekend!'],
    ],
  },
  plumber: {
    title: 'The plumber', intro: 'You called a plumber because a pipe is leaking in the kitchen. They’re ringing you back.',
    turns: [
      ['Hello? You rang me about a water leak?', 'Yes, I did. It’s a pipe in the kitchen.'],
      ['And have you turned off the stopcock?', 'I don’t know where it is.'],
      ['It’s usually under the sink or next to the meter.', 'I’ve found it, it’s under the sink.'],
      ['Great, close it tightly. I can’t make it today, but I’ll come round first thing tomorrow.', 'What time tomorrow, roughly?'],
      ['Between eight and half past. The call-out is twenty-five euros.', 'All right. And is the repair extra?'],
      ['Yes, it depends on the damage. See you tomorrow, and put a bucket underneath!'],
    ],
  },
  tshirt: {
    title: 'Selling a T-shirt', intro: 'You’re selling a T-shirt on a classified ads site. A buyer calls.',
    turns: [
      ['Good afternoon! I’m calling about the T-shirt you have for sale. Is it still available?', 'Yes, it’s still available.'],
      ['Great! And what size is it? It doesn’t say in the ad.', 'It’s a medium, but it’s a bit loose.'],
      ['And is it in good condition? Any stains or holes?', 'It’s like new, I’ve only worn it twice.'],
      ['You’re asking ten euros, right? Would you take seven?', 'Not seven, but I’ll do it for eight.'],
      ['All right, eight. Will you post it, or would you rather hand it over in person?', 'In person is easier. How about tomorrow at the station?'],
      ['Deal. I’ll be there at six and I’ll pay cash. See you tomorrow!'],
    ],
  },
  flat: {
    title: 'Renting a flat', intro: 'You’re calling about an advert for a flat to rent.',
    turns: [
      ['Yes, who’s speaking?', 'Good afternoon, I’m calling about the advert for the flat.'],
      ['Ah, the two-bedroom! Look, several people are already interested. How many is it for?', 'It’s for me and my husband.'],
      ['And do you have any animals? The landlord doesn’t accept dogs.', 'No, we don’t have any animals.'],
      ['The rent is seven hundred and fifty, water included, but electricity is extra. And there’s a deposit of two months’ rent.', 'So the deposit is one thousand five hundred euros?'],
      ['Exactly. If you’d like to see the place, I’m free tomorrow in the late afternoon.', 'Could it be at half past six?'],
      ['That’s settled. I’ll text you the address right away.'],
    ],
  },
  internet: {
    title: 'The internet company', intro: 'Your internet provider is calling with a ‘fantastic offer’.',
    turns: [
      ['Good afternoon! Am I speaking to the contract holder?', 'Yes, that’s me. What’s it about?'],
      ['We have an offer on: for three euros more a month, you double your speed.', 'And does that tie me to a contract?'],
      ['It does, for twenty-four months. But the first three are free.', 'That’s a long time. I’d rather stay as I am.'],
      ['I understand. And are you happy with the current service?', 'More or less. The internet drops in the evening.'],
      ['Then I’ll ask a technician to check the line. Are you at home on Wednesday morning?', 'Not on Wednesday, but I am on Thursday.'],
      ['Thursday it is, then. The technician will ring before coming. Have a good afternoon!'],
    ],
  },
  fire: {
    title: 'A forest fire', intro: 'You see a fire in the forest and call 112.',
    turns: [
      ['Emergency number, good afternoon. What’s happening?', 'There’s a fire in the forest! I can see flames and a lot of smoke.'],
      ['Where is it exactly? Tell me the road or the nearest village.', 'On the mountain road, two kilometres from the village.'],
      ['Are there houses nearby, or people in danger?', 'There are two houses, but I can’t see anyone.'],
      ['And is it very windy? Which way is the fire going?', 'It is, and the fire is moving up the hillside.'],
      ['The firefighters are already on their way. Are you safe?', 'I am, I’ve moved away from the smoke.'],
      ['Very good. Don’t go near the fire, and keep your phone on. Thank you for letting us know!'],
    ],
    lesson: 'In Portugal there’s one number for all emergency services: 112. Say exactly where it’s burning and whether there are houses or people nearby, and move to a safe place. Don’t try to put out a forest fire yourself.',
  },
  lost: {
    title: 'Someone found your wallet', intro: 'You’ve lost your wallet. A woman you don’t know is calling.',
    turns: [
      ['Good morning! I’ve found a wallet with a card of yours. You’ve lost it, haven’t you?', 'Yes, I have! Where did you find it?'],
      ['It was lying on the pavement, right in front of the chemist’s. What colour is it, just to make sure?', 'It’s brown, with a clasp.'],
      ['That’s the one. Listen, I’m working until seven. Do you want to come by and get it?', 'I do! Where do you work?'],
      ['At the bakery next to the post office. Ask for Fátima.', 'I’ll be there in twenty minutes, Fátima.'],
      ['Take your time, it won’t run away! The documents are all in here.', 'I don’t even know how to thank you!'],
      ['Oh, come on, don’t mention it. See you soon!'],
    ],
  },
  interview: {
    title: 'Invitation to an interview', intro: 'You’ve sent in your CV. The company is calling.',
    turns: [
      ['Good afternoon, we received your CV and we’d like to meet you. Are you available this week?', 'I am, especially from Wednesday on.'],
      ['Then perhaps Thursday at three. It would be best to arrive ten minutes early.', 'Agreed, I’ll be there at ten to three.'],
      ['May I ask why you left your last job?', 'The company closed at the end of the year.'],
      ['I see. The hours here are in shifts, including some weekends. Would that be a problem?', 'No, as long as I know in advance.'],
      ['The rota always comes out a month ahead. And how much would you hope to earn?', 'I’d rather talk about that in person.'],
      ['Of course. I’ll send you an email with the address. See you on Thursday!'],
    ],
  },
  scam: {
    title: 'A call ‘from the bank’', intro: 'A man is calling who says he’s from your bank.',
    turns: [
      ['Good afternoon, I’m calling from your bank’s security department. We’ve detected a suspicious transaction on your account.', 'What transaction is that?'],
      ['A transfer of nine hundred euros abroad. Was it you who authorised it?', 'No, I didn’t authorise anything.'],
      ['Then we have to cancel it right now. You’ll get a code by text. Just tell me the six numbers.', 'I don’t give codes over the phone.'],
      ['But if you don’t tell me now, you’ll lose the money! It’s urgent!', 'I’m going to hang up and ring the bank myself.'],
      ['There’s no point, the bank’s line is busy…', 'Then I’ll go there in person. Goodbye.'],
      ['Wait, don’t hang up!'],
    ],
    lesson: 'That was a scammer. A real bank never asks you to read out a code from a message. Hang up and ring the bank yourself, on the number on your card.',
  },
}
