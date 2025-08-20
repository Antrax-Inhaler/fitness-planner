// src/App.tsx
import React, { useState } from 'react';
import { Container, Nav, Navbar, Tab, Tabs } from 'react-bootstrap';
import MealList from './components/MealList';
import MealForm from './components/MealForm';
import WorkoutList from './components/WorkoutList';
import WorkoutForm from './components/WorkoutForm';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [key, setKey] = useState('meals');
  const [refreshMeals, setRefreshMeals] = useState(0);
  const [refreshWorkouts, setRefreshWorkouts] = useState(0);

  const handleMealAdded = () => {
    setRefreshMeals(prev => prev + 1);
  };

  const handleWorkoutAdded = () => {
    setRefreshWorkouts(prev => prev + 1);
  };

  return (
    <div className="App">
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">Fitness Planner</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link onClick={() => setKey('meals')}>Meals</Nav.Link>
              <Nav.Link onClick={() => setKey('workouts')}>Workouts</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Tabs
          activeKey={key}
          onSelect={(k) => setKey(k || 'meals')}
          className="mb-3"
        >
          <Tab eventKey="meals" title="Meals">
            <MealForm onMealAdded={handleMealAdded} />
            <hr />
            <MealList key={refreshMeals} />
          </Tab>
          <Tab eventKey="workouts" title="Workouts">
            <WorkoutForm onWorkoutAdded={handleWorkoutAdded} />
            <hr />
            <WorkoutList key={refreshWorkouts} />
          </Tab>
        </Tabs>
      </Container>
    </div>
  );
}

export default App;