import React, { useState } from 'react';
import { useApp } from '../context';
import { isPositiveNumber, generateId } from '../utils';
import type { UserProfile } from '../types';

const AVATARS = ['👤', '🔥', '💪', '🥗', '🏃', '🌟', '🍎', '💧', '🧘', '⚡', '🌈', '🎯', '💎', '🍀', '⭐', '🦋', '🍃', '🌻', '🐯', '🚀'];

export default function WelcomePage() {
  const { saveProfile } = useApp();
  const [nickname, setNickname] = useState('');
  const [avatar, setAvatar] = useState('👤');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!nickname.trim()) e.nickname = '请输入昵称';
    const ageNum = parseInt(age);
    if (!isPositiveNumber(ageNum) || ageNum > 150) e.age = '请输入有效年龄（1-150）';
    const heightNum = parseFloat(height);
    if (!isPositiveNumber(heightNum) || heightNum > 250) e.height = '请输入有效身高（1-250cm）';
    const weightNum = parseFloat(weight);
    if (!isPositiveNumber(weightNum) || weightNum > 500) e.weight = '请输入有效体重（1-500kg）';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const profile: UserProfile = {
      id: 'default',
      nickname: nickname.trim(),
      avatar,
      gender,
      age: parseInt(age),
      height: parseFloat(height),
      weight: parseFloat(weight),
    };
    await saveProfile(profile);
  };

  return (
    <div className="welcome">
      <h1>减脂记录</h1>
      <p>创建你的个人档案，开始记录每日能量</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>选择头像</label>
          <div className="avatar-grid">
            {AVATARS.map(a => (
              <button
                key={a}
                type="button"
                className={`avatar-option ${avatar === a ? 'selected' : ''}`}
                onClick={() => setAvatar(a)}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>昵称</label>
          <input
            type="text"
            placeholder="输入你的昵称"
            value={nickname}
            onChange={e => setNickname(e.target.value)}
          />
          {errors.nickname && <div className="error-text">{errors.nickname}</div>}
        </div>

        <div className="form-group">
          <label>性别</label>
          <div className="gender-select">
            <button
              type="button"
              className={`gender-btn ${gender === 'male' ? 'selected' : ''}`}
              onClick={() => setGender('male')}
            >
              ♂ 男
            </button>
            <button
              type="button"
              className={`gender-btn ${gender === 'female' ? 'selected' : ''}`}
              onClick={() => setGender('female')}
            >
              ♀ 女
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>年龄（岁）</label>
          <input
            type="number"
            placeholder="如 25"
            value={age}
            onChange={e => setAge(e.target.value)}
            min="1"
            max="150"
            inputMode="numeric"
          />
          {errors.age && <div className="error-text">{errors.age}</div>}
        </div>

        <div className="form-group">
          <label>身高（cm）</label>
          <input
            type="number"
            placeholder="如 170"
            value={height}
            onChange={e => setHeight(e.target.value)}
            min="1"
            max="250"
            step="0.1"
            inputMode="decimal"
          />
          {errors.height && <div className="error-text">{errors.height}</div>}
        </div>

        <div className="form-group">
          <label>体重（kg）</label>
          <input
            type="number"
            placeholder="如 65"
            value={weight}
            onChange={e => setWeight(e.target.value)}
            min="1"
            max="500"
            step="0.1"
            inputMode="decimal"
          />
          {errors.weight && <div className="error-text">{errors.weight}</div>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">开始使用</button>
        </div>
      </form>
    </div>
  );
}
