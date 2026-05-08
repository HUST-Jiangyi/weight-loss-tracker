import { useEffect, useState } from 'react';
import { useApp } from '../context';
import builtinFoods from '../data/foods';
import builtinExercises from '../data/exercises';
import type { FoodTemplate, ExerciseTemplate } from '../types';

const FOOD_CATEGORIES = ['主食', '肉蛋奶', '蔬菜', '水果', '饮料', '零食', '外卖'];
const EXERCISE_CATEGORIES = ['有氧', '力量', '柔韧', '球类'];

type Tab = 'food' | 'exercise';

export default function LibraryPage({ onAddIntake, onAddExercise }: {
  onAddIntake: () => void;
  onAddExercise: () => void;
}) {
  const [tab, setTab] = useState<Tab>('food');

  return (
    <div className="app-layout">
      <div className="page-header">
        <h1>常用库</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onAddIntake} style={{ fontSize: 13, color: 'var(--blue)', fontWeight: 500 }}>＋饮食</button>
          <button onClick={onAddExercise} style={{ fontSize: 13, color: 'var(--orange)', fontWeight: 500 }}>＋运动</button>
        </div>
      </div>
      <div className="page-content">
        <div className="tabs">
          <button className={`tab ${tab === 'food' ? 'active' : ''}`} onClick={() => setTab('food')}>食物</button>
          <button className={`tab ${tab === 'exercise' ? 'active' : ''}`} onClick={() => setTab('exercise')}>运动</button>
        </div>
        {tab === 'food' ? <FoodLibrary /> : <ExerciseLibrary />}
      </div>
    </div>
  );
}

function FoodLibrary() {
  const { addCustomFoodTemplate, deleteCustomFoodTemplate } = useApp();
  const [customFoods, setCustomFoods] = useState<FoodTemplate[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [kcal, setKcal] = useState('');
  const [category, setCategory] = useState('主食');

  const refreshCustom = async () => {
    const db = await import('../db');
    setCustomFoods(await db.getCustomFoodTemplates());
  };

  useEffect(() => { refreshCustom(); }, []);

  const handleAdd = async () => {
    if (!name.trim() || !kcal.trim()) return;
    const kcalNum = parseFloat(kcal);
    if (isNaN(kcalNum) || kcalNum <= 0) return;
    await addCustomFoodTemplate(name.trim(), kcalNum, category);
    setName('');
    setKcal('');
    await refreshCustom();
  };

  const handleDelete = async (id: string) => {
    await deleteCustomFoodTemplate(id);
    await refreshCustom();
  };

  const allFoods = [...customFoods, ...builtinFoods];

  return (
    <div>
      <button className="add-btn secondary" style={{ marginBottom: 12 }} onClick={() => setShowForm(!showForm)}>
        {showForm ? '收起' : '＋ 新增食物模板'}
      </button>

      {showForm && (
        <div className="card" style={{ marginBottom: 12 }}>
          <div className="form-group">
            <label>食物名称（含份量）</label>
            <input placeholder="如：鸡胸肉150g" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>能量（kcal）</label>
            <input type="number" placeholder="如：200" value={kcal} onChange={e => setKcal(e.target.value)} inputMode="decimal" />
          </div>
          <div className="form-group">
            <label>分类</label>
            <select value={category} onChange={e => setCategory(e.target.value)} style={{ minHeight: 44, borderRadius: 10, border: '1px solid var(--border)', width: '100%', padding: '0 14px' }}>
              {FOOD_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleAdd} disabled={!name.trim() || !kcal.trim()}>保存</button>
        </div>
      )}

      {FOOD_CATEGORIES.map(cat => {
        const items = allFoods.filter(f => f.category === cat);
        if (items.length === 0) return null;
        return (
          <div className="card" key={cat} style={{ padding: '12px 16px' }}>
            <div className="card-title">{cat}</div>
            <ul className="record-list">
              {items.map(item => (
                <li key={item.id} className="record-item" style={{ padding: '7px 0' }}>
                  <div className="record-info">
                    <div className="record-name" style={{ fontSize: 14 }}>{item.name}</div>
                  </div>
                  <div className="record-kcal" style={{ fontSize: 14 }}>{item.kcal} kcal</div>
                  {item.source === 'custom' && (
                    <button className="record-delete" onClick={() => handleDelete(item.id)}>✕</button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function ExerciseLibrary() {
  const { addCustomExerciseTemplate, deleteCustomExerciseTemplate } = useApp();
  const [customExercises, setCustomExercises] = useState<ExerciseTemplate[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [kcal, setKcal] = useState('');
  const [category, setCategory] = useState('有氧');

  useEffect(() => {
    (async () => {
      const db = await import('../db');
      setCustomExercises(await db.getCustomExerciseTemplates());
    })();
  }, []);

  const refreshCustom = async () => {
    const db = await import('../db');
    setCustomExercises(await db.getCustomExerciseTemplates());
  };

  const handleAdd = async () => {
    if (!name.trim() || !kcal.trim()) return;
    const kcalNum = parseFloat(kcal);
    if (isNaN(kcalNum) || kcalNum <= 0) return;
    await addCustomExerciseTemplate(name.trim(), kcalNum, category);
    setName('');
    setKcal('');
    await refreshCustom();
  };

  const handleDelete = async (id: string) => {
    await deleteCustomExerciseTemplate(id);
    await refreshCustom();
  };

  const allExercises = [...customExercises, ...builtinExercises];

  return (
    <div>
      <button className="add-btn secondary" style={{ marginBottom: 12 }} onClick={() => setShowForm(!showForm)}>
        {showForm ? '收起' : '＋ 新增运动模板'}
      </button>

      {showForm && (
        <div className="card" style={{ marginBottom: 12 }}>
          <div className="form-group">
            <label>运动名称（含时长）</label>
            <input placeholder="如：快走30分钟" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>消耗（kcal）</label>
            <input type="number" placeholder="如：120" value={kcal} onChange={e => setKcal(e.target.value)} inputMode="decimal" />
          </div>
          <div className="form-group">
            <label>分类</label>
            <select value={category} onChange={e => setCategory(e.target.value)} style={{ minHeight: 44, borderRadius: 10, border: '1px solid var(--border)', width: '100%', padding: '0 14px' }}>
              {EXERCISE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleAdd} disabled={!name.trim() || !kcal.trim()}>保存</button>
        </div>
      )}

      {EXERCISE_CATEGORIES.map(cat => {
        const items = allExercises.filter(e => e.category === cat);
        if (items.length === 0) return null;
        return (
          <div className="card" key={cat} style={{ padding: '12px 16px' }}>
            <div className="card-title">{cat}</div>
            <ul className="record-list">
              {items.map(item => (
                <li key={item.id} className="record-item" style={{ padding: '7px 0' }}>
                  <div className="record-info">
                    <div className="record-name" style={{ fontSize: 14 }}>{item.name}</div>
                  </div>
                  <div className="record-kcal exercise-kcal" style={{ fontSize: 14 }}>{item.kcal} kcal</div>
                  {item.source === 'custom' && (
                    <button className="record-delete" onClick={() => handleDelete(item.id)}>✕</button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
