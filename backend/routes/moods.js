const router = require('express').Router();
let Mood = require('../models/moods.model');

router.route('/').get((req, res) =>{
    Mood.find()
        .then(moods => res.json(moods))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/add').post((req, res) =>{
    const username = req.body.username;    
    const date = Date.parse(req.body.date);    
    const rate = Number(req.body.rate);
    const newMood = new Mood({username, date, rate});

    newMood.save()
        .then(() => res.json('Mood registered!'))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').get((req, res) =>{
    Mood.findById(req.params.id)
        .then(mood => res.json(mood))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').delete((req, res) =>{
    Mood.findByIdAndDelete(req.params.id)
        .then(() => res.json('Mood removed.'))
        .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/update/:id').post((req, res) =>{
    Mood.findById(req.params.id)
        .then(mood => {
             mood.username = req.body.username;
             mood.date = Date.parse(req.body.date);    
             mood.rate = Number(req.body.rate);

             mood.save()
                .then(() => res.json('Mood updated.'))
                .catch(err => res.status(400).json('Error: ' + err));
        })
        .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;
