import type { MoreCallPack } from '../../../../content/native.ts'

export const MORE: Record<string, MoreCallPack[]> = {
  courier: [{
    intro: 'A courier is calling: they’ve brought a parcel, but you’re out.',
    turns: [
      ['Good morning! I rang the bell, but nobody answered. I’ve got a parcel to deliver.', 'Sorry, I’m at work.'],
      ['Is there a neighbour who could take it?', 'Yes, Dona Rosa, on the first floor.'],
      ['I’ve already knocked, but she’s out too. Can I leave it at a café nearby?', 'Yes, at the café on the corner.'],
      ['Right. Do you know what time the café closes?', 'At eight, and I finish at six.'],
      ['Then you’ll have time. Bring a document with your name on it.', 'All right, I’ll bring my passport.'],
      ['Perfect. It’ll be at the café. Have a good day at work!'],
    ],
  }],
  restaurant: [{
    intro: 'You’ve got a table booked for today, but your plans have changed.',
    turns: [
      ['A Ribeira restaurant, good evening!', 'Good evening! I’ve got a booking for today and I’d like to change it.'],
      ['What name is the booking under, please?', 'It’s under Olena, for eight o’clock.'],
      ['I’ve found it. Do you want to change the time or the number of people?', 'Both: there are six of us, at nine.'],
      ['For six I only have two separate tables. They’re side by side.', 'That’s fine, as long as we’re close together.'],
      ['Very good. Will you want the dish of the day? It’s cod today.', 'We’ll choose when we get there, if that’s all right.'],
      ['Of course. See you at nine, then. Have a safe trip!'],
    ],
  }],
  day: [{
    intro: 'Your friend Marta is calling: she’s just back from her holiday.',
    turns: [
      ['Hi! I’m back from my holiday! Did you miss me?', 'Of course I did! How was it?'],
      ['It was great, but it rained for three days running. And what did you do?', 'I worked a lot and went to the beach on Sundays.'],
      ['I’m so jealous! Listen, I’ve brought you a present. Guess what it is!', 'Is it something to eat?'],
      ['Nearly! It’s a mountain cheese. Shall we try it on Saturday?', 'Let’s! I’ll bring the bread and the wine.'],
      ['Deal! And bring your sister, I haven’t seen her for months.', 'Good idea, I’ll ask her.'],
      ['See you on Saturday, then! Big hug!'],
    ],
  }],
  haircut: [{
    intro: 'You’ve got a haircut booked, but you need to move it.',
    turns: [
      ['The hairdresser’s on the square, good afternoon!', 'Good afternoon! I’ve got an appointment tomorrow, but I can’t come.'],
      ['What a pity! What time was the appointment?', 'It was at half past ten.'],
      ['I can see it. Shall I move it to next week?', 'Yes, to Tuesday, if possible.'],
      ['We’re closed on Tuesday. How about Wednesday, after lunch?', 'Wednesday at three is fine.'],
      ['Three o’clock, very good. Just your hair, or your beard too?', 'Just my hair, thanks.'],
      ['I’ve moved it. See you on Wednesday at three, then!'],
    ],
  }],
  clinic: [{
    intro: 'You’re phoning the clinic because you feel unwell.',
    turns: [
      ['Health centre, good morning. How can I help?', 'Good morning. I’d like an appointment today, I’ve got a temperature.'],
      ['How long have you been like this? Any other symptoms?', 'For two days, and my throat hurts.'],
      ['Have you taken anything for the temperature?', 'I took a tablet last night.'],
      ['Are you allergic to any medicine?', 'Not that I know of.'],
      ['The doctor can see you at quarter past twelve. Can you make it?', 'I can. Should I bring anything?'],
      ['Just your health card. Wrap up warm, and get well soon!'],
    ],
  }],
  plumber: [{
    intro: 'You’ve got no hot water. The repair service is calling.',
    turns: [
      ['Good afternoon! You asked for a water heater repair, didn’t you?', 'Yes, I’ve had no hot water since yesterday.'],
      ['Does it light and go out, or not even switch on?', 'It lights, but goes out straight away.'],
      ['It might just be the battery. Have you tried changing it?', 'I’ve changed it, but it’s still the same.'],
      ['Then I’ll have to take a look. Do you know the make and the year?', 'The make’s on the front, but I don’t know the year.'],
      ['No problem. I’m free early this evening, around seven.', 'I’ll be home by seven.'],
      ['See you later, then. And don’t touch the gas, all right?'],
    ],
  }],
  tshirt: [{
    intro: 'You’re selling a T-shirt. Someone looking for a present calls.',
    turns: [
      ['Hello, good afternoon! I saw your T-shirt online. Is the colour really the one in the photo?', 'It’s a bit darker than in the photo.'],
      ['That’s fine. It’s a present for my son, who’s twelve. Do you think it’ll fit him?', 'I think so, it’s a small.'],
      ['Great. And has it still got the tag? He’s fussy about used clothes.', 'It has, it’s never been worn.'],
      ['Then I’ll take it. Do you take MB Way?', 'I do. That’s twelve euros.'],
      ['Right. I work in the centre. Where can we meet?', 'In front of the library, at one?'],
      ['One is perfect. I’ll be wearing a red jacket. See you soon!'],
    ],
  }],
  flat: [{
    intro: 'You rent a flat. The landlord is calling.',
    turns: [
      ['Good morning, this is your landlord. Is everything all right with the flat?', 'Almost everything, but there’s damp in the bedroom.'],
      ['Damp? On the wall or on the ceiling?', 'On the ceiling, above the window.'],
      ['It must be the roof. I’ll send someone. When suits you?', 'Any day after five.'],
      ['All right. And by the way, this month’s rent hasn’t come in yet.', 'That’s strange, I made the transfer on Monday.'],
      ['Then it should arrive soon. Can you send me the receipt?', 'Of course, I’ll text it to you right now.'],
      ['Thank you. I’ll let you know the day for the roof. Speak soon!'],
    ],
  }],
  internet: [{
    intro: 'Your bill was too high, so you contacted your provider. They’re calling back.',
    turns: [
      ['Good afternoon! I’m calling about your complaint. Could you explain what happened?', 'This month’s bill came in much higher.'],
      ['Let me check. Have you got your customer number there?', 'One second, it’s at the top of the bill.'],
      ['I see, you were charged for a film channel. Did you order it?', 'No, I’ve never ordered any channel.'],
      ['I’m sorry about the mistake. I’ll remove it and refund you.', 'And when do I get the money?'],
      ['It’ll be taken off your next bill. Can I help with anything else?', 'No, that was all. Thank you.'],
      ['Thank you. Have a nice evening!'],
    ],
  }],
  fire: [{
    intro: 'You see grass burning by a path in the forest and call 112.',
    turns: [
      ['Emergency services, good afternoon. Do you need the police, the fire service or an ambulance?', 'The fire service! There’s scrub burning by the path.'],
      ['Can you tell me where you are? Can you see a sign or a marker?', 'I can see a sign: viewpoint, one kilometre.'],
      ['Good. Is it a big fire? Roughly what size?', 'About the size of a tennis court, but it’s growing.'],
      ['Are you alone, or are there other people on the path?', 'There are three of us, and we’re already on our way down.'],
      ['You’re doing the right thing. Move away from the smoke and don’t go back. Can you stay on the line?', 'I can, I’ve got enough battery.'],
      ['Thank you. The first crew will be there in ten minutes.'],
    ],
  }],
  lost: [{
    intro: 'You left your backpack on the bus. Someone is calling.',
    turns: [
      ['Good afternoon, this is the bus station. Did you leave a backpack on the bus?', 'I did! A blue backpack.'],
      ['We’ve got two blue ones here. What was in it?', 'A jacket, a book and a bottle of water.'],
      ['There’s a book in Ukrainian here. Is that the one?', 'That’s the one, what luck!'],
      ['You can pick it up until nine tonight, at counter three.', 'I can’t make it today. Are you open tomorrow?'],
      ['We are, from seven in the morning. We’ll keep it under your name.', 'Thank you very much. I’ll come by before work.'],
      ['You’re welcome. Please bring some ID. See you tomorrow!'],
    ],
  }],
  interview: [{
    intro: 'You’ve already had the interview. The company is calling.',
    turns: [
      ['Good afternoon! I’ve got good news: we’d like you to come and work with us.', 'That’s great! I’m really pleased.'],
      ['The contract is for six months and can be renewed. Does that sound all right?', 'It does. And is the salary what we agreed?'],
      ['It is, plus a meal allowance. When could you start?', 'At the beginning of next month.'],
      ['Great. I’ll need your tax number and a copy of your ID.', 'Can I send everything by email?'],
      ['You can, by Friday. If you have any questions, call me directly.', 'Thank you, I’ll send it today.'],
      ['Welcome to the team, then! See you soon!'],
    ],
  }],
  scam: [{
    intro: 'A man is calling: your parcel is supposedly held up.',
    turns: [
      ['Good morning, I’m calling from the post office. Your parcel is being held at customs.', 'What parcel? I’m not expecting anything.'],
      ['It’s from abroad, perhaps a present. There’s just a two-euro fee to pay.', 'And how do I pay it?'],
      ['It’s simple: I’ll send you a link and you put in your card details.', 'I don’t put my card details into links.'],
      ['I’m warning you, if you don’t pay today, the parcel will be destroyed!', 'Then I’ll ask at the post office on my street.'],
      ['They don’t know anything about it, this is a special service…', 'Then you’re not from the post office. Goodbye.'],
      ['No, wait, madam!'],
    ],
  }],
}
