import { useState } from 'react'
import Header from './components/Header'
import HostDashboard from './components/HostDashboard'
import { mockProperties, mockHostStats } from './data/mockData'
import type { Property } from './types'
import './App.css'

function App() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);

  const handleAddProperty = () => {
    alert('Add property functionality - would open a form to add a new property');
  };

  const handleEditProperty = (id: string) => {
    const property = properties.find(p => p.id === id);
    alert(`Edit property: ${property?.title}\nThis would open an edit form for property ID: ${id}`);
  };

  const handleDeleteProperty = (id: string) => {
    if (confirm('Are you sure you want to delete this property?')) {
      setProperties(properties.filter(p => p.id !== id));
    }
  };

  return (
    <div className="app">
      <Header userName="Host" isHost={true} />
      <HostDashboard
        properties={properties}
        hostStats={mockHostStats}
        onAddProperty={handleAddProperty}
        onEditProperty={handleEditProperty}
        onDeleteProperty={handleDeleteProperty}
      />
    </div>
  )
}

export default App
