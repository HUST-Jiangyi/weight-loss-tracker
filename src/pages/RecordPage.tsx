import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context';
import { nowTime } from '../utils';

export default function RecordPage({ initialTab, onBack }: { initialTab?: 'intake' | 'exercise'; onBack: () => void }) {
  const [tab, setTab] = useState<'intake' | 'exercise'>(initialTab ?? 'intake');

  return (
    <div className="app-layout">
      <div className="page-header">
        <h1>新增记录</h1>
        <button onClick={onBack} style={{ fontSize: 14, color: 'var(--blue)', fontWeight: 500 }}>
          完成
        </button>
      </div>
      <div className="page-content">
        <div className="tabs">
          <button className={`tab ${tab === 'intake' ? 'active' : ''}`} onClick={() => setTab('intake')}>
            饮食
          </button>
          <button className={`tab ${tab === 'exercise' ? 'active' : ''}`} onClick={() => setTab('exercise')}>
            运动
          </button>
        </div>

        {tab === 'intake' ? <IntakeForm onBack={onBack} /> : <ExerciseForm onBack={onBack} />}
      </div>
    </div>
  );
}

function IntakeForm({ onBack }: { onBack: () => void }) {
  const { addIntake, searchFoods } = useApp();
  const [foodName, setFoodName] = useState('');
  const [kcal, setKcal] = useState('');
  const [time, setTime] = useState(nowTime());
  const [note, setNote] = useState('');
  const [results, setResults] = useState<ReturnType<typeof searchFoods>>([]);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (foodName.trim()) {
        const r = searchFoods(foodName);
        setResults(r);
        setShowResults(true);
      } else {
        setResults([]);
        setShowResults(false);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [foodName, searchFoods]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selectFood = (item: typeof results[0]) => {
    setFoodName(item.name);
    setKcal(String(item.kcal));
    setShowResults(false);
    inputRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodName.trim() || !kcal.trim()) return;
    const kcalNum = parseFloat(kcal);
    if (isNaN(kcalNum) || kcalNum <= 0) return;
    await addIntake(foodName.trim(), kcalNum, time, note.trim());
    onBack();
  };

  const isValid = foodName.trim() && kcal.trim() && parseFloat(kcal) > 0;

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>食物名称</label>
        <div className="search-wrapper" ref={searchRef}>
          <input
            ref={inputRef}
            type="text"
            placeholder="搜索食物模板..."
            value={foodName}
            onChange={e => setFoodName(e.target.value)}
            autoComplete="off"
          />
          {showResults && results.length > 0 && (
            <div className="search-results">
              {results.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="search-result-item"
                  onClick={() => selectFood(item)}
                >
                  <span className="search-result-name">{item.name}</span>
                  <span className="search-result-kcal">· {item.kcal} kcal</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="form-group">
        <label>能量（kcal）</label>
        <input
          type="number"
          placeholder="输入热量值"
          value={kcal}
          onChange={e => setKcal(e.target.value)}
          inputMode="decimal"
          step="0.1"
        />
      </div>

      <div className="form-group">
        <label>时间</label>
        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>备注（可选）</label>
        <input
          type="text"
          placeholder="如：午餐、加餐"
          value={note}
          onChange={e => setNote(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onBack}>取消</button>
        <button type="submit" className="btn btn-primary" disabled={!isValid}>保存</button>
      </div>
    </form>
  );
}

function ExerciseForm({ onBack }: { onBack: () => void }) {
  const { addExercise, searchExercises } = useApp();
  const [name, setName] = useState('');
  const [kcal, setKcal] = useState('');
  const [time, setTime] = useState(nowTime());
  const [note, setNote] = useState('');
  const [results, setResults] = useState<ReturnType<typeof searchExercises>>([]);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (name.trim()) {
        const r = searchExercises(name);
        setResults(r);
        setShowResults(true);
      } else {
        setResults([]);
        setShowResults(false);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [name, searchExercises]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selectExercise = (item: typeof results[0]) => {
    setName(item.name);
    setKcal(String(item.kcal));
    setShowResults(false);
    inputRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !kcal.trim()) return;
    const kcalNum = parseFloat(kcal);
    if (isNaN(kcalNum) || kcalNum <= 0) return;
    await addExercise(name.trim(), kcalNum, time, note.trim());
    onBack();
  };

  const isValid = name.trim() && kcal.trim() && parseFloat(kcal) > 0;

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>运动名称</label>
        <div className="search-wrapper" ref={searchRef}>
          <input
            ref={inputRef}
            type="text"
            placeholder="搜索运动模板..."
            value={name}
            onChange={e => setName(e.target.value)}
            autoComplete="off"
          />
          {showResults && results.length > 0 && (
            <div className="search-results">
              {results.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="search-result-item"
                  onClick={() => selectExercise(item)}
                >
                  <span className="search-result-name">{item.name}</span>
                  <span className="search-result-kcal">· {item.kcal} kcal</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="form-group">
        <label>消耗（kcal）</label>
        <input
          type="number"
          placeholder="输入消耗的热量"
          value={kcal}
          onChange={e => setKcal(e.target.value)}
          inputMode="decimal"
          step="0.1"
        />
      </div>

      <div className="form-group">
        <label>时间</label>
        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>备注（可选）</label>
        <input
          type="text"
          placeholder="如：晨跑、晚上"
          value={note}
          onChange={e => setNote(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onBack}>取消</button>
        <button type="submit" className="btn btn-primary" disabled={!isValid}>保存</button>
      </div>
    </form>
  );
}
