import { useApp } from '../context';

function sortByTime<T extends { time: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.time.localeCompare(b.time));
}

export default function TodayPage({ onAddIntake, onAddExercise }: {
  onAddIntake: () => void;
  onAddExercise: () => void;
}) {
  const { profile, intakes, exercises, totalIntake, totalExercise, bmr, netEnergy, deleteIntake, deleteExercise } = useApp();
  const sortedIntakes = sortByTime(intakes);
  const sortedExercises = sortByTime(exercises);

  if (!profile) return null;

  const statusClass = netEnergy < 0 ? 'negative' : netEnergy === 0 ? 'zero' : 'positive';

  const statusText = netEnergy < 0
    ? `今日仍有热量缺口 ${Math.abs(netEnergy)} kcal`
    : netEnergy === 0
    ? '今日基本平衡'
    : `今日已超标 ${netEnergy} kcal`;

  const hintText = netEnergy < 0
    ? `距离今日平衡还可摄入约 ${Math.abs(netEnergy)} kcal`
    : netEnergy > 0
    ? `已超过今日平衡约 ${netEnergy} kcal`
    : '';

  return (
    <div className="app-layout">
      <div className="page-content">
        {/* Profile header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div className="avatar">{profile.avatar}</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>{profile.nickname}</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              基础代谢 {bmr} kcal/天
            </div>
          </div>
        </div>

        {/* Energy overview */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="energy-row">
            <div className="energy-item intake">
              <div className="label">摄入</div>
              <div className="value">{totalIntake} <span className="unit">kcal</span></div>
            </div>
            <div className="energy-item exercise">
              <div className="label">运动</div>
              <div className="value">{totalExercise} <span className="unit">kcal</span></div>
            </div>
            <div className={`energy-item net ${statusClass}`}>
              <div className="label">净能量</div>
              <div className="value">{(netEnergy > 0 ? '+' : '') + netEnergy} <span className="unit">kcal</span></div>
            </div>
          </div>

          <div className={`status-banner ${statusClass}`}>
            {statusText}
            {hintText && <div className="status-hint">{hintText}</div>}
          </div>
        </div>

        {/* Intake records */}
        <div className="card">
          <div className="card-title">饮食记录</div>
          {intakes.length === 0 ? (
            <div className="empty-state" style={{ padding: '16px 0' }}>
              <div className="empty-text">暂无饮食记录</div>
            </div>
          ) : (
            <ul className="record-list">
              {sortedIntakes.map(r => (
                <li key={r.id} className="record-item">
                  <div className="record-info">
                    <div className="record-name">{r.foodName}</div>
                    <div className="record-meta">{r.time}{r.note ? ` · ${r.note}` : ''}</div>
                  </div>
                  <div className="record-kcal">+{r.kcal}</div>
                  <button className="record-delete" onClick={() => deleteIntake(r.id)}>✕</button>
                </li>
              ))}
            </ul>
          )}
          <button className="add-btn primary" style={{ marginTop: 8 }} onClick={onAddIntake}>
            ＋ 添加饮食
          </button>
        </div>

        {/* Exercise records */}
        <div className="card">
          <div className="card-title">运动记录</div>
          {exercises.length === 0 ? (
            <div className="empty-state" style={{ padding: '16px 0' }}>
              <div className="empty-text">暂无运动记录</div>
            </div>
          ) : (
            <ul className="record-list">
              {sortedExercises.map(r => (
                <li key={r.id} className="record-item">
                  <div className="record-info">
                    <div className="record-name">{r.name}</div>
                    <div className="record-meta">{r.time}{r.note ? ` · ${r.note}` : ''}</div>
                  </div>
                  <div className="record-kcal exercise-kcal">-{r.kcal}</div>
                  <button className="record-delete" onClick={() => deleteExercise(r.id)}>✕</button>
                </li>
              ))}
            </ul>
          )}
          <button className="add-btn primary" style={{ marginTop: 8 }} onClick={onAddExercise}>
            ＋ 添加运动
          </button>
        </div>
      </div>
    </div>
  );
}
