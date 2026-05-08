import React, { useEffect, useState } from 'react';
import { useApp } from '../context';
import { calcBMR, formatDate } from '../utils';
import * as db from '../db';
import type { DailySummary, IntakeRecord, ExerciseRecord } from '../types';

interface DayData {
  date: string;
  intakes: IntakeRecord[];
  exercises: ExerciseRecord[];
  bmr: number;
}

export default function HistoryPage() {
  const { profile } = useApp();
  const [days, setDays] = useState<DayData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<DayData | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const profileData = await db.getProfile();
        const bmrValue = profileData
          ? calcBMR(profileData.gender, profileData.weight, profileData.height, profileData.age)
          : 0;
        const allIntakes = await db.getAllIntakeRecords();
        const allExercises = await db.getAllExerciseRecords();

        const dateMap = new Map<string, { intakes: IntakeRecord[]; exercises: ExerciseRecord[] }>();

        allIntakes.forEach(r => {
          if (!dateMap.has(r.date)) dateMap.set(r.date, { intakes: [], exercises: [] });
          dateMap.get(r.date)!.intakes.push(r);
        });
        allExercises.forEach(r => {
          if (!dateMap.has(r.date)) dateMap.set(r.date, { intakes: [], exercises: [] });
          dateMap.get(r.date)!.exercises.push(r);
        });

        const result = Array.from(dateMap.entries())
          .sort(([a], [b]) => b.localeCompare(a))
          .map(([date, data]) => ({ date, ...data, bmr: bmrValue }));

        setDays(result);
      } catch {
        // ignore
      }
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <div className="loading-screen">加载中...</div>;

  return (
    <div className="app-layout">
      <div className="page-content">
        {days.length === 0 ? (
          <div className="empty-state" style={{ marginTop: 40 }}>
            <div className="empty-icon">📊</div>
            <div className="empty-text">还没有任何记录</div>
          </div>
        ) : (
          days.map(day => {
            const totalIntake = day.intakes.reduce((s, r) => s + r.kcal, 0);
            const totalExercise = day.exercises.reduce((s, r) => s + r.kcal, 0);
            const net = totalIntake - totalExercise - day.bmr;
            const cls = net < 0 ? 'negative' : net === 0 ? 'zero' : 'positive';

            return (
              <div
                key={day.date}
                className="card"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedDay(day)}
              >
                <div className="history-date">{formatDate(day.date)}</div>
                <div className="history-summary">
                  <span>🍽️ 摄入 {totalIntake}</span>
                  <span>🏃 运动 {totalExercise}</span>
                  <span>⚡ BMR {day.bmr}</span>
                  <span className="net" style={{ color: `var(--${cls === 'negative' ? 'green' : cls === 'zero' ? 'blue' : 'red'})` }}>
                    {net < 0 ? '缺口' : net === 0 ? '平衡' : '超标'} {Math.abs(net)}
                  </span>
                </div>
                <div className="history-click-hint">点击查看明细 →</div>
              </div>
            );
          })
        )}
      </div>

      {/* Day detail modal */}
      {selectedDay && (
        <div className="overlay" onClick={() => setSelectedDay(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '90%', maxHeight: '70vh', overflow: 'auto' }}>
            <div className="day-detail-header">{formatDate(selectedDay.date)}</div>

            {selectedDay.intakes.length > 0 && (
              <>
                <div className="detail-section-title">🍽️ 饮食记录</div>
                <ul className="record-list" style={{ marginBottom: 8 }}>
                  {selectedDay.intakes.map(r => (
                    <li key={r.id} className="record-item" style={{ padding: '6px 0' }}>
                      <div className="record-info">
                        <div className="record-name">{r.foodName}</div>
                        <div className="record-meta">{r.time}</div>
                      </div>
                      <div className="record-kcal">+{r.kcal}</div>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {selectedDay.exercises.length > 0 && (
              <>
                <div className="detail-section-title">🏃 运动记录</div>
                <ul className="record-list" style={{ marginBottom: 8 }}>
                  {selectedDay.exercises.map(r => (
                    <li key={r.id} className="record-item" style={{ padding: '6px 0' }}>
                      <div className="record-info">
                        <div className="record-name">{r.name}</div>
                        <div className="record-meta">{r.time}</div>
                      </div>
                      <div className="record-kcal exercise-kcal">-{r.kcal}</div>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {selectedDay.intakes.length === 0 && selectedDay.exercises.length === 0 && (
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', margin: '16px 0' }}>当天无记录</p>
            )}

            <div className="form-actions">
              <button className="btn btn-secondary" onClick={() => setSelectedDay(null)}>关闭</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
