import React from 'react'
import {hydrateRoot} from 'react-dom/client'
import Root from './main'

if (document.getElementById('home')) {
  hydrateRoot(document.getElementById('root'), <Root/>)
}
