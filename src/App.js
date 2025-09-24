import {Switch, Route} from 'react-router-dom'

import Home from './components/HomeRoute'
import Login from './components/LoginRoute'
import NotFound from './components/NotFoundRoute'

import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/ebank/login" component={Login} />
    <Route exact path="/" component={Home} />
    <Route component={NotFound} />
  </Switch>
)

export default App
