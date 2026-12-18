import { useState, useEffect } from 'react';
import {
  fetchItems,
  createItem,
  updateItem,
  deleteItem,
} from '../services/itemService';

const STATUS_CYCLE = ['todo', 'in-progress', 'done'];

/**
 * Manage workspace items and CRUD/status-cycling helpers when enabled.
 */
export function useItems(enabled = true) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState('');
  const [prevEnabled, setPrevEnabled] = useState(enabled);

  if (enabled !== prevEnabled) {
    setPrevEnabled(enabled);
    setError('');
    setLoading(enabled);
    if (!enabled) {
      setItems([]);
    }
  }

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    fetchItems()
      .then((data) => {
        if (!cancelled) setItems(data || []);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Failed to load workspace items.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  const addItem = async (payload) => {
    const newItem = await createItem(payload);
    setItems((prev) => [...prev, newItem]);
    return newItem;
  };

  const toggleStatus = async (item) => {
    const currentIndex = STATUS_CYCLE.indexOf(item.status);
    const nextStatus = STATUS_CYCLE[(currentIndex + 1) % STATUS_CYCLE.length];
    const updated = await updateItem(item._id, { status: nextStatus });
    setItems((prev) =>
      prev.map((existing) => (existing._id === item._id ? updated : existing))
    );
    return updated;
  };

  const removeItem = async (id) => {
    await deleteItem(id);
    setItems((prev) => prev.filter((item) => item._id !== id));
  };

  return { items, loading, error, addItem, toggleStatus, removeItem };
}
