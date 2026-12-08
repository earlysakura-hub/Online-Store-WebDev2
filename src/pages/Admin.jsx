/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file provides the administrator's product management page.
 * It receives the current user's profile and product records from shared hooks.
 * It prevents non-admin profiles from opening the management form.
 * It sends validated form values to the REST API to add or edit products.
 * It displays inventory records and controls for saving or deleting items.
 */

import { useState } from 'react';
import { request, useProducts } from '../lib/products';

import { useAuth } from '../context/AuthContext';

// Show the inventory editor only to admin profiles.
export default function Admin() {
  const { profile } = useAuth();

  if (profile?.role !== 'admin') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold text-red-600">
          Access Denied
        </h1>
        <p className="mt-2 text-gray-600">
          You do not have permission to view this page.
        </p>
      </div>
    );
  }

  return <Inventory />;
}

// Submit product changes and refresh the inventory list.
function Inventory() {
  const { products, loading, error, reload } = useProducts();
  const [edit, setEdit] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function change(method, id, body) {
    setBusy(true);
    try {
      await request(id == null ? '' : '/' + id, method, body);
      setEdit(null);
      setMessage(method === 'DELETE' ? 'Product deleted.' : 'Product saved.');
      reload();
    } catch (e) { setMessage(e.message); }
    finally { setBusy(false); }
  }
  function save(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    data.price = Number(data.price);
    data.rating = data.rating === '' ? null : Number(data.rating);
    data.release_date ||= null;
    data.size ||= null;
    change(edit ? 'PUT' : 'POST', edit?.id, data);
  }
  return <section className="max-w-4xl mx-auto px-5 py-10">
    <h1 className="text-3xl font-bold mb-5">Manage products</h1>
    <form key={edit?.id ?? 'new'} onSubmit={save}>
      <fieldset disabled={busy} className="grid sm:grid-cols-2 gap-4 bg-white rounded-xl p-5">
        {['name','category','price','size','release_date','image','description','rating'].map(name =>
          <label key={name} className="capitalize text-sm">{name.replace('_',' ')}
            <input className="block w-full border rounded p-2" name={name}
              defaultValue={edit?.[name] ?? ''} required={['name','price','category'].includes(name)}
              type={name === 'release_date' ? 'date' : ['price','rating'].includes(name) ? 'number' : 'text'}
              min="0" max={name === 'rating' ? 5 : undefined} step="0.01" />
          </label>)}
        <label>Availability<select className="block w-full border rounded p-2" name="availability" defaultValue={edit?.availability}>
          {['In Stock','Low Stock','Out of Stock'].map(x => <option key={x}>{x}</option>)}
        </select></label>
        <button className="bg-indigo-600 text-white rounded-lg p-3">{edit ? 'Save changes' : 'Add product'}</button>
        {edit && <button type="button" onClick={() => setEdit(null)}>Cancel</button>}
      </fieldset>
    </form>
    <p role="status" className="my-5">{error || (loading ? 'Loading...' : message)}</p>
    {products.map(p => <div key={p.id} className="flex gap-4 border-b py-4">
      <span className="flex-1">{p.name} - CAD {p.price.toFixed(2)}</span>
      <button disabled={busy} onClick={() => {setEdit(p); setMessage(''); window.scrollTo(0,0);}}>Edit</button>
      <button disabled={busy} className="text-red-700" onClick={() => {
        if (window.confirm('Delete ' + p.name + '?')) change('DELETE', p.id);
      }}>Delete</button>
    </div>)}
  </section>;
}
