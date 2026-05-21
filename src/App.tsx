import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, User, Heart, ShieldAlert, Settings, Info, CloudLightning, RefreshCw, KeyRound, CheckCircle2, HelpCircle 
} from 'lucide-react';
import { CheckInDay, Activity, TeacherLesson, NeighborHelp, RedemptionRecord, Role } from './types';
import { sfx } from './utils/audio';
import ElderTerminal from './components/ElderTerminal';
import ChildrenTerminal from './components/ChildrenTerminal';
import CommunityTerminal from './components/CommunityTerminal';

export default function App() {
  const [role, setRole] = useState<Role>('elder');
  const [totalEggs, setTotalEggs] = useState<number>(15);
  const [isEmergency, setIsEmergency] = useState<boolean>(false);
  const [redemptions, setRedemptions] = useState<RedemptionRecord[]>([]);

  // May 2026 Check-in Days (Local time May 21st, 2026)
  const [checkInDays, setCheckInDays] = useState<CheckInDay[]>([]);

  // Monthly Tea Party activities list
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 'act-1',
      title: '🌺 五月鲜花茶话会及红歌大合唱',
      time: '今天下午 14:00',
      location: '1F社区大礼堂',
      category: 'social',
      desc: '重温光辉岁月，齐唱经典红歌。现场提供西瓜、草莓点心，由居委会王大姐做乐器伴奏，欢迎阿姨们积极报名。',
      joinedCount: 14,
      isRegistered: false,
      tags: ['免费水果', '怀旧红歌', '邻里话家常']
    },
    {
      id: 'act-2',
      title: '🩺 慢病防治义诊与高血压养生汤品尝',
      time: '本周五上午 09:30',
      location: '5号楼党群之家',
      category: 'health',
      desc: '请华西二院退休医师坐诊，测血压、量脉搏，现场教熬防燥去暑消暑绿豆养生汤，并赠送中药防蚊包一盒。',
      joinedCount: 22,
      isRegistered: false,
      tags: ['名中医坐诊', '老友搭伙', '好礼相送']
    }
  ]);

  // Neighborly Help Requests list
  const [neighborRequests, setNeighborRequests] = useState<NeighborHelp[]>([
    {
      id: 'req-1',
      title: '代缴复查医保卡和领降压药',
      elderName: '张秀兰',
      building: '5号楼',
      type: 'buy',
      desc: '李大姐，我今朝腿有些发僵下不来楼，能帮我把医保本带到二号楼对口服务机上刷个卡拿降压药吗？',
      time: '5-20 14:15',
      status: 'completed',
      volunteerName: '李秀琴阿姨'
    }
  ]);

  // Initialize CheckIn list during mounting
  useEffect(() => {
    const list: CheckInDay[] = [];
    const todayNum = 21; // Local time May 21st
    // May has 31 days
    for (let i = 1; i <= 31; i++) {
      const dayStr = `2026-05-${i < 10 ? '0' + i : i}`;
      // Setup mock check-ins for the past (checked in 15 days of 20 days prior to today)
      let checked = false;
      if (i < todayNum) {
        // Checked in days: 1, 2, 4, 5, 7, 8, 9, 10, 12, 13, 14, 15, 17, 18, 19, 20 (Total 16 days checkin)
        const checkedArr = [1, 2, 4, 5, 7, 8, 9, 10, 12, 13, 14, 15, 17, 18, 19, 20];
        checked = checkedArr.includes(i);
      } else if (i === todayNum) {
        checked = false; // today is un-checked yet
      }
      
      list.push({
        dayStr,
        dayNum: i,
        isCheckedIn: checked,
        isToday: i === todayNum
      });
    }
    setCheckInDays(list);
    // Setting default total check-ins count based on past checked count + any simulator adjustments
    setTotalEggs(16);
  }, []);

  // Handle Elderly check-in action
  const handleCheckIn = () => {
    setCheckInDays(prev => prev.map(d => {
      if (d.isToday) {
        return { ...d, isCheckedIn: true };
      }
      return d;
    }));
    setTotalEggs(prev => prev + 1);
  };

  // Give bonus egg during smart class simulator game or gift feed
  const handleAddBonusEgg = () => {
    setTotalEggs(prev => prev + 1);
  };

  // Register modern monthly tea party activity
  const handleRegisterActivity = (id: string) => {
    setActivities(prev => prev.map(act => {
      if (act.id === id) {
        return { ...act, isRegistered: true, joinedCount: act.joinedCount + 1 };
      }
      return act;
    }));
  };

  // Submit help request
  const handleAddNeighborHelp = (type: 'buy' | 'clean' | 'companion' | 'device', desc: string) => {
    const typeNames: Record<string, string> = { 
      buy: '代买买菜/配药', 
      clean: '家务捎带清扫', 
      companion: '找好老友聊天唠嗑', 
      device: '辅导智能生活调试' 
    };
    const now = new Date();
    const timeStr = `5-21 ${now.getHours() < 10 ? '0' + now.getHours() : now.getHours()}:${now.getMinutes() < 10 ? '0' + now.getMinutes() : now.getMinutes()}`;
    
    const newReq: NeighborHelp = {
      id: `req-${Date.now()}`,
      title: typeNames[type] || '邻里求助',
      elderName: '张秀兰',
      building: '5号楼1单元401',
      type,
      desc,
      time: timeStr,
      status: 'pending'
    };
    setNeighborRequests(prev => [newReq, ...prev]);
  };

  // Accepted neighbor help requests (from Community backend admin dashboard)
  const handleAcceptHelp = (id: string, volunteerName: string) => {
    setNeighborRequests(prev => prev.map(req => {
      if (req.id === id) {
        return { ...req, status: 'accepted', volunteerName };
      }
      return req;
    }));
  };

  // Submit check-in eggs redemption to community ledger
  const handleRequestRedemption = (count: number) => {
    const recordId = `VIP-EGG-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRedemption: RedemptionRecord = {
      id: recordId,
      elderName: '张秀兰',
      eggCount: count,
      redeemedAt: '10:45',
      status: 'pending'
    };
    setRedemptions(prev => [newRedemption, ...prev]);
  };

  // Community staff approves redemption, handles balance deduction!
  const handleReleaseEggs = (id: string) => {
    // 1. Mark records as redeemed and finalized
    setRedemptions(prev => prev.map(rec => {
      if (rec.id === id) {
        return { ...rec, status: 'released' };
      }
      return rec;
    }));
    // 2. Safely deduct/clear the total checked eggs in the elder's balance card!
    setTotalEggs(0);
  };

  const handleRoleToggle = (newRole: Role) => {
    sfx.playTap();
    setRole(newRole);
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* FLOATING MULTI-PORTAL TELEMETRY STATUS BAR AT VERY TOP */}
      <div className="bg-amber-100 text-amber-950 px-4 py-2 text-xs font-semibold flex flex-wrap justify-between items-center gap-2 border-b border-amber-200 shadow-inner">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 bg-amber-500 rounded-full animate-ping"></span>
          <span><b>💡 跨端数据全实时联动测试栏：</b></span>
          <span className="text-stone-600 bg-white/50 px-2 py-0.5 rounded">
            妈妈金蛋日历已获：<b>{totalEggs}</b> 枚 🥚
          </span>
          <span className="text-stone-600 bg-white/50 px-2 py-0.5 rounded">
            本日状态：{checkInDays.find(d => d.isToday)?.isCheckedIn ? '✅ 窗帘已拉开 (安全无恙)' : '🌙 窗帘未拉 (等待起帘签到)'}
          </span>
          {isEmergency && (
            <span className="bg-red-500 text-white font-bold px-2 py-0.5 rounded animate-bounce">
              ⚠️ 高危红警触发中!
            </span>
          )}
        </div>
        <div className="text-amber-850 font-bold flex items-center gap-2">
          <span>当前时间：2026-05-21 08:26</span>
          <span className="text-amber-300">|</span>
          <span className="bg-amber-600 text-white px-2 py-0.5 rounded-sm">Vite 3000 Ingress</span>
        </div>
      </div>

      {/* COMPACT FLOATING PORTAL CONTROLLER */}
      <div className="bg-white p-3.5 border-b border-stone-200 shadow-md sticky top-0 md:top-auto z-40">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-2xl filter drop-shadow">🔑</span>
            <div>
              <h2 className="text-lg font-black tracking-tight text-stone-900 leading-none">“为老服务小钥匙”</h2>
              <span className="text-[10px] text-stone-400 font-extrabold tracking-wider block mt-1 uppercase">
                COMMUNITY智慧康养三端仿真屏
              </span>
            </div>
          </div>

          {/* THREE CORE ROLES TABS SWITCHER */}
          <div className="flex bg-stone-100 p-1 rounded-2xl border border-stone-250 w-full sm:w-auto relative max-w-md">
            
            <button
              onClick={() => handleRoleToggle('elder')}
              className={`flex-1 py-2 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 ${
                role === 'elder' 
                  ? 'bg-amber-500 text-white shadow-md font-bold' 
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <User className="h-4 w-4 shrink-0" />
              <span>👵 老人居家端 (大字)</span>
            </button>

            <button
              onClick={() => handleRoleToggle('child')}
              className={`flex-1 py-2 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 ${
                role === 'child' 
                  ? 'bg-emerald-600 text-white shadow-md font-bold' 
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Heart className="h-4 w-4 shrink-0" />
              <span>👨‍👩‍👧 远程子女端</span>
            </button>

            <button
              onClick={() => handleRoleToggle('community')}
              className={`flex-1 py-2 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 ${
                role === 'community' 
                  ? 'bg-slate-850 bg-slate-800 text-white shadow-md font-bold' 
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <Users className="h-4 w-4 shrink-0" />
              <span>🏢 网格社区后台大屏</span>
            </button>

          </div>
        </div>
      </div>

      {/* CORE VIEWPORT CARDS */}
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          {role === 'elder' && (
            <motion.div
              key="elder"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <ElderTerminal 
                checkInDays={checkInDays}
                onCheckIn={handleCheckIn}
                activities={activities}
                onRegisterActivity={handleRegisterActivity}
                neighborRequests={neighborRequests}
                addNeighborRequest={handleAddNeighborHelp}
                triggerEmergency={setIsEmergency}
                isEmergency={isEmergency}
                totalEggs={totalEggs}
                addBonusEgg={handleAddBonusEgg}
              />
            </motion.div>
          )}

          {role === 'child' && (
            <motion.div
              key="child"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <ChildrenTerminal 
                checkInDays={checkInDays}
                neighborRequests={neighborRequests}
                totalEggs={totalEggs}
                addBonusEgg={handleAddBonusEgg}
                redemptions={redemptions}
                requestRedemption={handleRequestRedemption}
              />
            </motion.div>
          )}

          {role === 'community' && (
            <motion.div
              key="community"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <CommunityTerminal 
                checkInDays={checkInDays}
                neighborRequests={neighborRequests}
                onAcceptHelp={handleAcceptHelp}
                redemptions={redemptions}
                onReleaseEggs={handleReleaseEggs}
                isEmergency={isEmergency}
                triggerEmergency={setIsEmergency}
                totalEggs={totalEggs}
                elderName="张秀兰"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* HUMBLE ACCESSIBLE FOOTER */}
      <footer className="bg-stone-900 text-stone-400 py-6 border-t border-stone-850 text-center text-sm font-semibold select-all">
        <p className="tracking-wide">“为老服务小钥匙” —— 社区智慧康养民生示范工程研发组</p>
        <p className="text-xs text-stone-500 mt-1 select-none">
          利用本智能终端，每天早间 07:00-10:00 拉开窗帘发出平安声，全自动换蛋并筑牢孤寡长者安全闭环
        </p>
      </footer>

    </div>
  );
}
