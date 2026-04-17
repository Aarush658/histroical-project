const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'events.json');

const defaultEvents = {
  events: [
    {
      id: 1,
      title: "भारत की आजादी",
      date: "1947-08-15",
      desc: "भारत को ब्रिटिश शासन से आजादी मिली। पंडित जवाहरलाल नेहरू ने पहला प्रधानमंत्री के रूप में लाल किले से देश को संबोधित किया।",
      category: "स्वतंत्रता संग्राम",
      importance: 10,
      image: "https://images.unsplash.com/photo-1596799323595-8c1c65534b93?w=400"
    },
    {
      id: 2,
      title: "चंद्रयान-2 लॉन्च",
      date: "2019-07-22",
      desc: "ISRO ने चंद्रयान-2 को सफलतापूर्वक लॉन्च किया। यह भारत का दूसरा चंद्र मिशन था।",
      category: "विज्ञान",
      importance: 9,
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400"
    }
  ]
};

async function readEvents() {
  try {
    const data = await fs.readFile(DATA_PATH, 'utf8');
    return JSON.parse(data);
  } catch {
    await fs.writeFile(DATA_PATH, JSON.stringify(defaultEvents, null, 2));
    return defaultEvents;
  }
}

async function writeEvents(data) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
}

// APIs
app.get('/events', async (req, res) => {
  const { data } = await readEvents();
  res.json(data);
});

app.get('/events/:id', async (req, res) => {
  const { data } = await readEvents();
  const event = data.find(e => e.id == req.params.id);
  event ? res.json(event) : res.status(404).json({error: 'नहीं मिला'});
});

app.post('/events', async (req, res) => {
  const { data } = await readEvents();
  const newEvent = {
    id: Date.now(),
    ...req.body
  };
  data.push(newEvent);
  await writeEvents({data});
  res.json(newEvent);
});

app.put('/events/:id', async (req, res) => {
  const { data } = await readEvents();
  const index = data.findIndex(e => e.id == req.params.id);
  if(index > -1) {
    data[index] = {...data[index], ...req.body};
    await writeEvents({data});
    res.json(data[index]);
  } else {
    res.status(404).json({error: 'नहीं मिला'});
  }
});

app.delete('/events/:id', async (req, res) => {
  const { data } = await readEvents();
  const newData = data.filter(e => e.id != req.params.id);
  await writeEvents({data: newData});
  res.json({success: true});
});

app.listen(4000, () => {
  console.log('🚀 Server chal raha hai: http://localhost:4000');
});