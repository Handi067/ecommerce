const express = require('express');
const { searchCatalog, voiceSearch, imageSearch } = require('./search.controller');

const router = express.Router();

router.get('/', searchCatalog);
router.post('/voice', voiceSearch);
router.post('/image', imageSearch);

module.exports = router;
