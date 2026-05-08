import React, { useState } from 'react';
import { useApp } from '../context';
import { isPositiveNumber } from '../utils';
import type { UserProfile } from '../types';

const AVATARS = ['👤', '🔥', '💪', '🥗', '🏃', '🌟', '🍎', '💧', '🧘', '⚡', '🌈', '🎯', '💎', '🍀', '⭐', '🦋', '🍃', '🌻', '🐯', '🚀'];

export default function ProfilePage() {
  const { profile, bmr, saveProfile, clearAll } = useApp();
  const [editing, setEditing] = useState(false);
  const [nickname, setNickname] = useState(profile?.nickname ?? '');
  const [avatar, setAvatar] = useState(profile?.avatar ?? '👤');
  const [gender, setGender] = useState<'male' | 'female'>(profile?.gender ?? 'male');
  const [age, setAge] = useState(String(profile?.age ?? ''));
  const [height, setHeight] = useState(String(profile?.height ?? ''));
  const [weight, setWeight] = useState(String(profile?.weight ?? ''));
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!profile) return null;

  const startEdit = () => {
    setNickname(profile.nickname);
    setAvatar(profile.avatar);
    setGender(profile.gender);
    setAge(String(profile.age));
    setHeight(String(profile.height));
    setWeight(String(profile.weight));
    setErrors({});
    setEditing(true);
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!nickname.trim()) e.nickname = '请输入昵称';
    const ageNum = parseInt(age);
    if (!isPositiveNumber(ageNum) || ageNum > 150) e.age = '请输入有效年龄';
    const heightNum = parseFloat(height);
    if (!isPositiveNumber(heightNum) || heightNum > 250) e.height = '请输入有效身高';
    const weightNum = parseFloat(weight);
    if (!isPositiveNumber(weightNum) || weightNum > 500) e.weight = '请输入有效体重';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    const updated: UserProfile = {
      id: 'default',
      nickname: nickname.trim(),
      avatar,
      gender,
      age: parseInt(age),
      height: parseFloat(height),
      weight: parseFloat(weight),
    };
    await saveProfile(updated);
    setEditing(false);
  };

  const handleClear = async () => {
    await clearAll();
    setShowClearConfirm(false);
  };

  return (
    <div className="app-layout">
      <div className="page-content">
        {!editing ? (
          <>
            {/* Profile display */}
            <div className="profile-header">
              <div className="avatar large">{profile.avatar}</div>
              <div className="info">
                <div className="name">{profile.nickname}</div>
                <div className="bmr-text">
                  {profile.gender === 'male' ? '♂ 男' : '♀ 女'} · {profile.age}岁 · {profile.height}cm · {profile.weight}kg
                </div>
                <div className="bmr-text">基础代谢 (BMR): <strong>{bmr} kcal/天</strong></div>
              </div>
            </div>

            <button className="add-btn primary" onClick={startEdit} style={{ marginBottom: 12 }}>
              编辑资料
            </button>

            <div className="card">
              <div className="card-title">数据管理</div>
              <button
                className="add-btn secondary"
                style={{ color: 'var(--red)' }}
                onClick={() => setShowClearConfirm(true)}
              >
                清空所有数据
              </button>
            </div>

            <div style={{ textAlign: 'center', padding: 24, fontSize: 12, color: 'var(--text-secondary)' }}>
              减脂记录 v1.0 · 数据仅保存在本机
            </div>
          </>
        ) : (
          <>
            <div className="page-header" style={{ position: 'static', padding: '0 0 16px', borderBottom: 'none' }}>
              <h1>编辑资料</h1>
              <button onClick={() => setEditing(false)} style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}>
                取消
              </button>
            </div>

            <div className="form-group">
              <label>头像</label>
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
              <input value={nickname} onChange={e => setNickname(e.target.value)} />
              {errors.nickname && <div className="error-text">{errors.nickname}</div>}
            </div>

            <div className="form-group">
              <label>性别</label>
              <div className="gender-select">
                <button className={`gender-btn ${gender === 'male' ? 'selected' : ''}`} onClick={() => setGender('male')}>♂ 男</button>
                <button className={`gender-btn ${gender === 'female' ? 'selected' : ''}`} onClick={() => setGender('female')}>♀ 女</button>
              </div>
            </div>

            <div className="form-group">
              <label>年龄（岁）</label>
              <input type="number" value={age} onChange={e => setAge(e.target.value)} inputMode="numeric" />
              {errors.age && <div className="error-text">{errors.age}</div>}
            </div>

            <div className="form-group">
              <label>身高（cm）</label>
              <input type="number" value={height} onChange={e => setHeight(e.target.value)} step="0.1" inputMode="decimal" />
              {errors.height && <div className="error-text">{errors.height}</div>}
            </div>

            <div className="form-group">
              <label>体重（kg）</label>
              <input type="number" value={weight} onChange={e => setWeight(e.target.value)} step="0.1" inputMode="decimal" />
              {errors.weight && <div className="error-text">{errors.weight}</div>}
            </div>

            <div className="form-actions">
              <button className="btn btn-primary" onClick={handleSave}>保存</button>
            </div>
          </>
        )}
      </div>

      {/* Clear confirm modal */}
      {showClearConfirm && (
        <div className="overlay" onClick={() => setShowClearConfirm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>清空所有数据</h3>
            <p>此操作将删除你的角色档案和所有记录数据，此操作不可恢复。确定要继续吗？</p>
            <div className="form-actions">
              <button className="btn btn-secondary" onClick={() => setShowClearConfirm(false)}>取消</button>
              <button className="btn btn-danger" onClick={handleClear}>确认清空</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
