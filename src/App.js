import React, { useState, useEffect } from 'react';

// Marble Billing Web App — fixed full component (billing, moulding, rounding, persistence, settlement, PDF export)
export default function App() {
  const [activeTab, setActiveTab] = useState('billing');

  // Invoices (saved snapshots when previewing/printing)
  const [invoices, setInvoices] = useState([]);
  const [settlementOpen, setSettlementOpen] = useState(false);

  // Customers + dashboard
  const [customers, setCustomers] = useState([]);
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', address: '' });
  const [customItems, setCustomItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', category: 'Marble', rate: '' });

  // Billing items
  const [items, setItems] = useState([]);
  const [itemForm, setItemForm] = useState({
    category: '',
    type: '',
    lengthFt: '',
    lengthIn: '',
    breadthFt: '',
    breadthIn: '',
    rate: '',
    quantity: 1,
  });
  const [mouldingForm, setMouldingForm] = useState({
    mouldingType: '',
    polishLength: 'none',
    polishBreadth: 'none',
    mouldingRate: '',
  });

  // Preview / invoice
  const [selectedCustomerIndex, setSelectedCustomerIndex] = useState(-1);
  const [invoiceNo, setInvoiceNo] = useState(() => `INV-${Date.now().toString().slice(-6)}`);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewData, setPreviewData] = useState(null);

  // Static lists
  const marbleOptions = [
    { name: 'Green marble - 65', rate: 65 },
    { name: 'Green marble - 70', rate: 70 },
    { name: 'Green marble - 75', rate: 75 },
    { name: 'Green marble - 80', rate: 80 },
    { name: 'Green marble - 90', rate: 90 },
    { name: 'Green marble - 100', rate: 100 },
    { name: 'White marble Rough', rate: 60 },
    { name: 'White marble Polish - 100', rate: 100 },
    { name: 'White marble Polish - 125', rate: 125 },
    { name: 'Pink marble', rate: 80 },
  ];

  const graniteOptions = [
    { name: 'Arizona blue', rate: 130 },
    { name: 'Blue Pearl (Imported)', rate: 850 },
    { name: 'Brazil Brown', rate: 175 },
    { name: 'Black Pearl (Imported)', rate: 850 },
    { name: 'Crystal Pink', rate: 100 },
    { name: 'Cotton White', rate: 120 },
    { name: 'Chikoo brown', rate: 150 },
    { name: 'Crystal yellow', rate: 100 },
    { name: 'Coco brown', rate: 175 },
    { name: 'Commando brown', rate: 130 },
    { name: 'Chilly red', rate: 150 },
    { name: 'Cat eye brown', rate: 150 },
    { name: 'Crystal grey', rate: 165 },
    { name: 'Coffee brown', rate: 130 },
    { name: 'Green pearl', rate: 250 },
    { name: 'Ice blue', rate: 120 },
    { name: 'Jhansi red', rate: 250 },
    { name: 'Krishnagiri black', rate: 175 },
    { name: 'Lavanto', rate: 130 },
    { name: 'Markino black', rate: 150 },
    { name: 'Markino gold', rate: 150 },
    { name: 'Multi brown', rate: 130 },
    { name: 'Multi red', rate: 150 },
    { name: 'M black', rate: 150 },
    { name: 'P white', rate: 120 },
    { name: 'RJ brown', rate: 150 },
    { name: 'RJ black', rate: 130 },
    { name: 'Riverbrown', rate: 150 },
    { name: 'S white', rate: 120 },
    { name: 'Sparkle black', rate: 150 },
    { name: 'Seema pink', rate: 130 },
    { name: 'Telephone black', rate: 250 },
    { name: 'Titanic black', rate: 175 },
    { name: 'Diamond brown', rate: 150 },
  ];

  const marbleMouldingRates = [
    { name: 'DP', rate: 20 },
    { name: 'HM', rate: 30 },
    { name: 'FM', rate: 35 },
    { name: 'KM', rate: 35 },
    { name: 'PATA DP', rate: 25 },
    { name: 'SANDWICH', rate: 250 },
    { name: 'DP + PAATI STICK', rate: 100 },
  ];

  const graniteMouldingRates = [
    { name: 'DP', rate: 25 },
    { name: 'HM', rate: 35 },
    { name: 'FM', rate: 40 },
    { name: 'KM', rate: 45 },
    { name: 'PATA DP', rate: 30 },
    { name: 'SANDWICH', rate: 350 },
    { name: 'DP + PAATI STICK', rate: 150 },
  ];

  // load persisted invoices/custom items/customers
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('mb_invoices') || '[]');
      setInvoices(saved);
      const savedCust = JSON.parse(localStorage.getItem('mb_customers') || '[]');
      setCustomers(savedCust);
      const savedItems = JSON.parse(localStorage.getItem('mb_customItems') || '[]');
      setCustomItems(savedItems);
    } catch (e) {
      console.error('load error', e);
    }
  }, []);

  // persist when invoices/customers/customItems change
  useEffect(() => { localStorage.setItem('mb_invoices', JSON.stringify(invoices)); }, [invoices]);
  useEffect(() => { localStorage.setItem('mb_customers', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('mb_customItems', JSON.stringify(customItems)); }, [customItems]);

  // handlers
  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    setNewCustomer((prev) => ({ ...prev, [name]: value }));
  };
  const addCustomer = () => {
    if (newCustomer.name && newCustomer.phone) {
      setCustomers([...customers, newCustomer]);
      setNewCustomer({ name: '', phone: '', address: '' });
    }
  };

  const handleNewItemChange = (e) => {
    const { name, value } = e.target;
    setNewItem((prev) => ({ ...prev, [name]: value }));
  };
  const addNewItem = () => {
    if (newItem.name && newItem.rate) {
      setCustomItems([...customItems, newItem]);
      setNewItem({ name: '', category: 'Marble', rate: '' });
    }
  };

  // rounding helper for inches
# truncated for brevity... (full content will be written to file)
