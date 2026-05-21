import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, Moon, Volume2, ShieldAlert, Check, Users, ArrowRight, BookOpen, 
  MapPin, Calendar as CalIcon, HelpCircle, PhoneCall, Gift, Send, 
  AlertTriangle, CheckSquare, Sparkles, RefreshCw, X
} from 'lucide-react';
import { CheckInDay, Activity, TeacherLesson, NeighborHelp, RedemptionRecord } from '../types';
import { sfx } from '../utils/audio';

interface ElderTerminalProps {
  checkInDays: CheckInDay[];
  onCheckIn: () => void;
  activities: Activity[];
  onRegisterActivity: (id: string) => void;
  neighborRequests: NeighborHelp[];
  addNeighborRequest: (type: 'buy' | 'clean' | 'companion' | 'device', desc: string) => void;
  triggerEmergency: (active: boolean) => void;
  isEmergency: boolean;
  totalEggs: number;
  addBonusEgg: () => void;
}

export default function ElderTerminal({
  checkInDays,
  onCheckIn,
  activities,
  onRegisterActivity,
  neighborRequests,
  addNeighborRequest,
  triggerEmergency,
  isEmergency,
  totalEggs,
  addBonusEgg
}: ElderTerminalProps) {
  // Voice readout simulator
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  
  // Modals / Simulator State
  const [showRedemption, setShowRedemption] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [selectedHelpType, setSelectedHelpType] = useState<'buy' | 'clean' | 'companion' | 'device' | null>(null);
  const [customHelpDesc, setCustomHelpDesc] = useState('');
  
  // Interactive smart teaching state
  const [showTeacher, setShowTeacher] = useState(false);
  const [teacherStep, setTeacherStep] = useState(0); // 0: intro, 1-4: simulation, 5: success
  const [simAnswer, setSimAnswer] = useState<string | null>(null);

  // SOS Countdown
  const [sosCountdown, setSosCountdown] = useState<number | null>(null);
  const [sosTimerId, setSosTimerId] = useState<NodeJS.Timeout | null>(null);

  // Today's Date Info
  const todayChecked = checkInDays.find(d => d.isToday)?.isCheckedIn || false;

  // Handle curtain and check-in click
  const handleCurtainCheckIn = () => {
    if (todayChecked) return;
    sfx.playSuccess();
    onCheckIn();
    triggerVoiceReadout(
      "拉开窗帘，平安早安！签到成功，已为您放入今日鸡蛋。本月已经累计攒下 " + 
      (totalEggs + 1) + " 枚野生土鸡蛋，下午两点的茶话会在社区一楼活动室，期待您的到来。"
    );
  };

  const triggerVoiceReadout = (text: string) => {
    sfx.playTap();
    setVoiceText(text);
    setIsPlayingVoice(true);
    // Auto turn off simulation after 8s
    setTimeout(() => {
      setIsPlayingVoice(false);
    }, 8500);
  };

  // Start SOS call
  const handleSOSClick = () => {
    sfx.playWarning();
    setSosCountdown(3);
    const id = setInterval(() => {
      setSosCountdown(prev => {
        if (prev === null) return null;
        if (prev <= 1) {
          clearInterval(id);
          triggerEmergency(true);
          sfx.playWarning();
          return null;
        }
        sfx.playWarning();
        return prev - 1;
      });
    }, 1000) as any;
    setSosTimerId(id);
  };

  const cancelSOS = () => {
    sfx.playTap();
    if (sosTimerId) {
      clearInterval(sosTimerId);
      setSosTimerId(null);
    }
    setSosCountdown(null);
  };

  // Start Interactive Phone Simulator
  const startTeachingSim = () => {
    sfx.playTap();
    setShowTeacher(true);
    setTeacherStep(1);
    setSimAnswer(null);
  };

  const handleTeacherStepNext = (step: number) => {
    sfx.playTap();
    if (step === 5) {
      // Completed, give gold egg as a game reward!
      addBonusEgg();
      sfx.playSuccess();
    }
    setTeacherStep(step);
  };

  const submitHelpRequest = () => {
    if (!selectedHelpType) return;
    sfx.playSuccess();
    const typeNames = { buy: '代买菜', clean: '清扫房屋', companion: '陪伴聊天', device: '调试智能电视/手机' };
    const desc = customHelpDesc.trim() || `需要好邻居帮我进行一次：${typeNames[selectedHelpType]}`;
    addNeighborRequest(selectedHelpType, desc);
    setShowHelpModal(false);
    setSelectedHelpType(null);
    setCustomHelpDesc('');
  };

  return (
    <div className="bg-amber-50/50 min-h-screen text-stone-800 pb-32 font-sans selection:bg-amber-200">
      
      {/* Dynamic VOICE ASSISTANT Subtitle banner at top */}
      <AnimatePresence>
        {isPlayingVoice && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-amber-600 text-white p-4 py-3 shadow-lg flex items-start gap-3 sticky top-0 z-40 text-lg md:text-xl font-medium border-b border-amber-500 rounded-b-xl"
          >
            <div className="bg-white/20 p-2 rounded-full mt-0.5 animate-pulse shrink-0">
              <Volume2 className="h-6 w-6 stroke-[3]" />
            </div>
            <div className="flex-1">
              <span className="text-yellow-200 font-bold block text-sm tracking-wider uppercase">🔊 语音助手播报中:</span>
              <p className="mt-1 leading-relaxed text-stone-100">{voiceText}</p>
            </div>
            <button 
              onClick={() => setIsPlayingVoice(false)}
              className="p-1 hover:bg-white/10 rounded"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-4 pt-6">
        
        {/* Welcome Block with Voice Help */}
        <div className="bg-white p-6 rounded-3xl border-2 border-amber-100 shadow-sm mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-green-150 text-green-700 px-3 py-1 rounded-full text-base font-bold flex items-center gap-1.5 border border-green-200">
                <span className="h-3.5 w-3.5 bg-green-500 rounded-full animate-pulse inline-block"></span>
                社区平安认证已联通
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-stone-900 mt-2">
              早上好，<span className="text-amber-700 underline decoration-wavy decoration-amber-400">张秀兰阿姨</span>
            </h1>
            <p className="text-stone-500 mt-1.5 text-lg font-medium flex items-center gap-1.5">
              <span>今天：2026年5月21日 · 晴暖</span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-600 font-semibold text-base py-0.5 px-2 bg-stone-100 rounded-md">76岁独居</span>
            </p>
          </div>
          
          <button 
            onClick={() => triggerVoiceReadout("张阿姨好，我是小钥匙智能助手。点击下方最醒目的‘开窗签到’按钮来报平安，系统就会帮您在本月日历表格里生成一个大鸡蛋，月底可以换取真鸡蛋哦！别忘了看看下面邻居给您的留言和下午的红歌茶话会活动！")}
            className="bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold px-5 py-3 rounded-2xl flex items-center gap-2 border-2 border-amber-200 transition-all text-lg scale-102 hover:scale-105"
          >
            <Volume2 className="h-6 w-6 stroke-[2.5]" />
            <span>听系统指导</span>
          </button>
        </div>

        {/* SECTION 1: "窗帘行动" GAME - INTERACTIVE CURTAIN & EGG BOX */}
        <section className="bg-white rounded-3xl border-2 border-amber-200/80 shadow-md p-6 mb-6">
          <div className="flex items-start justify-between border-b border-amber-100 pb-4 mb-5">
            <div>
              <h2 className="text-2xl font-black text-stone-900 flex items-center gap-2">
                <span className="text-3xl text-amber-500">🏆</span>
                窗帘行动 · 每日早安签到
              </h2>
              <p className="text-stone-500 text-base font-semibold mt-1">
                拉开窗帘报平安，每天攒一颗新鲜土鸡蛋！
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-200 px-4 py-2 rounded-2xl text-right">
              <p className="text-xs text-stone-500 font-bold">本月累计鸡蛋</p>
              <p className="text-2xl font-black text-amber-700 flex items-center gap-1 justify-end">
                <span>{totalEggs}</span>
                <span className="text-lg">枚</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* Interactive Window/Curtains Drawing Block */}
            <div className="md:col-span-5 bg-stone-900 rounded-2xl overflow-hidden relative min-h-[260px] flex flex-col items-center justify-center border-4 border-stone-800 shadow-inner">
              
              {/* Backside: The sunrise when curtains are open */}
              <div className="absolute inset-0 bg-gradient-to-b from-sky-400 via-amber-200 to-yellow-100 flex flex-col items-center justify-center p-4 text-center">
                <Sun className="h-16 w-16 text-yellow-500 animate-spin-slow drop-shadow" />
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: todayChecked ? 1 : 0.8, opacity: todayChecked ? 1 : 0 }}
                  className="mt-2 text-stone-900"
                >
                  <p className="text-xl font-black">阳光洒进来啦！</p>
                  <p className="text-sm font-bold text-stone-700 bg-white/60 px-2 py-0.5 rounded-full mt-1 inline-block">
                    今日安全已报备成功
                  </p>
                </motion.div>
                
                {/* Simulated Egg sitting in window sill */}
                {todayChecked && (
                  <motion.div 
                    initial={{ y: 20, rotate: -20, scale: 0 }}
                    animate={{ y: 0, rotate: 0, scale: 1 }}
                    transition={{ type: "spring", delay: 0.4 }}
                    className="absolute bottom-3 flex flex-col items-center"
                  >
                    <div className="relative">
                      <span className="text-4xl filter drop-shadow">🥚</span>
                      <span className="absolute -top-1.5 -right-1 text-xs bg-red-500 text-white rounded-full px-1.5 font-bold uppercase animate-bounce">+1</span>
                    </div>
                    <span className="bg-amber-600 text-white font-extrabold text-xs px-2 py-0.5 rounded-md shadow-sm mt-0.5">
                      今日鸡蛋放入日历！
                    </span>
                  </motion.div>
                )}
              </div>

              {/* Curtain left & right blocks */}
              <AnimatePresence>
                {!todayChecked && (
                  <>
                    {/* Cozy nighttime/closed view gradient underneath */}
                    <div className="absolute inset-0 bg-stone-950 flex flex-col items-center justify-center text-center p-4">
                      <Moon className="h-12 w-12 text-slate-400 mb-2" />
                      <p className="text-stone-300 font-bold text-lg">窗帘还没拉开哦</p>
                      <p className="text-stone-500 text-sm">点右侧黄色大按钮，一键起床签到！</p>
                    </div>

                    {/* Left curtain */}
                    <motion.div 
                      key="leftCurtain"
                      className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-stone-800 to-amber-900 border-r border-amber-800/40 z-10 shadow-lg flex flex-col justify-between p-3"
                      exit={{ x: '-100%' }}
                      transition={{ duration: 0.8, ease: 'easeInOut' }}
                    >
                      <div className="h-2 bg-stone-700/80 rounded w-full"></div>
                      <div className="flex flex-col gap-1 items-start pl-3 opacity-60">
                        <div className="h-2 w-12 bg-amber-200/50 rounded"></div>
                        <div className="h-2 w-8 bg-amber-200/50 rounded"></div>
                      </div>
                      <div className="h-2 bg-stone-700/80 rounded w-1/2"></div>
                    </motion.div>

                    {/* Right curtain */}
                    <motion.div 
                      key="rightCurtain"
                      className="absolute top-0 bottom-0 right-0 w-1/2 bg-gradient-to-l from-stone-800 to-amber-900 border-l border-amber-800/40 z-10 shadow-lg flex flex-col justify-between p-3"
                      exit={{ x: '100%' }}
                      transition={{ duration: 0.8, ease: 'easeInOut' }}
                    >
                      <div className="h-2 bg-stone-700/80 rounded w-full"></div>
                      <div className="flex flex-col gap-1 items-end pr-3 opacity-60">
                        <div className="h-2 w-12 bg-amber-200/50 rounded"></div>
                        <div className="h-2 w-8 bg-amber-200/50 rounded"></div>
                      </div>
                      <div className="h-2 bg-stone-700/80 rounded w-1/2 self-end"></div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Check-in CTA Controls */}
            <div className="md:col-span-7 flex flex-col justify-between py-1">
              <div>
                <span className="text-stone-500 font-bold text-base block mb-1">⏰ 早安报平安：</span>
                {todayChecked ? (
                  <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 text-emerald-900">
                    <p className="text-xl font-bold flex items-center gap-1.5 shrink-0">
                      <Check className="h-6 w-6 stroke-[3] text-emerald-600 bg-emerald-200 rounded-full p-0.5" />
                      今天已安全拉帘签到！
                    </p>
                    <p className="text-base text-emerald-700 font-semibold mt-1">
                      签到时间：今天早上 07:35 分。已向儿女推送平安短信，并为您增加了一枚新鲜蔬菜积分鸡蛋！
                    </p>
                  </div>
                ) : (
                  <div>
                    <h3 className="text-xl font-extrabold text-stone-900 mb-2 leading-tight">
                      起床点一下，儿女少牵挂！
                    </h3>
                    <p className="text-stone-600 font-medium text-lg leading-relaxed mb-4">
                      早上好！第一件事就是拉开窗帘。点击下方大按钮签到，全自动通知子女和居委会，健康又安全。
                    </p>
                  </div>
                )}
              </div>

              {/* ACTION BUTTON */}
              {!todayChecked ? (
                <button
                  onClick={handleCurtainCheckIn}
                  className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-stone-900 font-black text-2xl py-5 px-6 rounded-2xl shadow-md border-b-4 border-amber-700 transition-all hover:translate-y-0.5 active:translate-y-1 active:border-b-0 flex items-center justify-center gap-3 scale-102"
                >
                  <Sun className="h-8 w-8 text-amber-950 animate-bounce" />
                  <span>一键拉开窗帘 · 平安签到</span>
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowRedemption(true)}
                    className="flex-1 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold py-3.5 px-4 rounded-xl text-lg border border-amber-300 transition-colors flex items-center justify-center gap-2"
                  >
                    <Gift className="h-5 w-5" />
                    <span>查看社区鸡蛋兑换券</span>
                  </button>
                  <button
                    onClick={() => triggerVoiceReadout("张阿姨，您本月已经积累了 " + totalEggs + " 枚鸡蛋，预计月底在社区二号活动室凭电子兑换券兑换实物大鸡蛋。社区居委会说，积累超过20枚，还能得一箱有机大豆油哦！继续保持！")}
                    className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold p-3.5 rounded-xl border border-stone-350"
                    title="点击听大字规则"
                  >
                    <HelpCircle className="h-6 w-6" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* THE GAMIFIED EGG CALENDAR GRID */}
          <div className="mt-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-stone-50 p-4 rounded-2xl border border-stone-200 mb-4 gap-2">
              <div className="flex items-center gap-2">
                <span className="p-1 px-2.5 bg-amber-600 text-white font-extrabold rounded-lg text-sm">游戏规则</span>
                <p className="text-stone-700 font-bold text-base">
                  金蛋日历里盛放着已签到的奖品鸡蛋。本月凑满 12枚 就能去居委会兑换一盒 12只的乡下柴鸡蛋！
                </p>
              </div>
              <div className="text-stone-600 text-sm font-bold shrink-0">
                本月进度：<span className="text-amber-700 font-black text-base">{totalEggs}</span> / 20枚
              </div>
            </div>

            {/* Egg Grid */}
            <div className="bg-amber-100/30 p-4 rounded-2xl border-2 border-dashed border-amber-250">
              <p className="text-stone-500 font-bold text-sm mb-3 flex items-center gap-1">
                <span>📅 5月份金蛋箱日历 (当前：2026年5月)</span>
                <span className="text-xs font-normal text-stone-400 font-mono">(1-31日，放入鸡蛋表示签到过)</span>
              </p>

              <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-11 gap-3.5">
                {checkInDays.map((day) => {
                  return (
                    <div 
                      key={day.dayStr}
                      className={`aspect-square flex flex-col justify-between p-2 rounded-xl transition-all relative ${
                        day.isToday 
                          ? 'border-2 border-amber-500 bg-amber-50/80 ring-2 ring-amber-300 shadow-md ring-offset-1' 
                          : 'border border-stone-200 bg-white'
                      }`}
                    >
                      {/* Day number */}
                      <span className={`text-xs font-black font-mono leading-none ${
                        day.isToday 
                          ? 'text-amber-800' 
                          : 'text-stone-400'
                      }`}>
                        {day.dayNum}
                        {day.isToday && <span className="ml-1 text-[9px] bg-amber-600 text-white rounded px-0.5">今天</span>}
                      </span>

                      {/* Egg Icon / Placeholder Status */}
                      <div className="flex items-center justify-center flex-1 py-1">
                        {day.isCheckedIn ? (
                          <motion.div
                            initial={{ scale: 0, rotate: -30 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="relative cursor-pointer"
                            onClick={() => triggerVoiceReadout(`这是5月${day.dayNum}日的鸡蛋，当天已拉帘平安签到。健康棒棒哒！`)}
                          >
                            {/* Realistic Egg Emoji */}
                            <span className="text-3xl filter drop-shadow select-none">🥚</span>
                            {/* Little fresh status tag */}
                            <span className="absolute -bottom-1 -right-1 block bg-green-500 text-[8px] text-white font-black rounded-full h-3 w-3 leading-none flex items-center justify-center">✓</span>
                          </motion.div>
                        ) : (
                          <div 
                            className="w-8 h-8 rounded-full border-2 border-dashed border-stone-200 flex items-center justify-center opacity-30 select-none"
                            onClick={() => {
                              if (day.isToday) {
                                handleCurtainCheckIn();
                              } else {
                                triggerVoiceReadout(`5月${day.dayNum}日没有完成拉帘子签到哦。不过别在意，今天好好吃饭！`);
                              }
                            }}
                          >
                            <span className="text-stone-400 text-xs font-bold leading-none">{day.dayNum}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Milestone Indicator */}
              <div className="mt-4 pt-4 border-t border-amber-200/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-lg font-bold text-stone-800">
                <p className="flex items-center gap-1.5">
                  <span className="text-xl">⭐</span>
                  <span>本月已攒好：</span>
                  <span className="text-amber-700 font-extrabold bg-amber-100 px-3 py-0.5 rounded-full">{totalEggs}枚农家土鸡蛋</span>
                </p>
                <div className="flex gap-2">
                  <span className="bg-orange-100 text-orange-850 px-3 py-1 rounded-xl text-sm border border-orange-200">
                    可换金卡兑换券: {Math.floor(totalEggs / 12)} 张
                  </span>
                  <span className="bg-stone-100 text-stone-700 px-3 py-1 rounded-xl text-sm border border-stone-200">
                    散蛋余额: {totalEggs % 12} 个
                  </span>
                </div>
              </div>

            </div>
          </div>

        </section>

        {/* 2 COLUMN GRID FOR SECONDARY SYSTEMS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* LEFT: 月度茶话会 (Activity Board) */}
          <section className="bg-white rounded-3xl border-2 border-stone-200 shadow-sm p-5">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
              <h2 className="text-xl font-bold text-stone-900 flex items-center gap-1.5">
                <span className="text-2xl">🏮</span>
                月度茶话会 · 活动中心
              </h2>
              <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2 py-1 rounded-lg">老人爱交友</span>
            </div>

            <div className="space-y-4">
              {activities.map(act => (
                <div 
                  key={act.id} 
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    act.isRegistered 
                      ? 'border-green-300 bg-green-50/40' 
                      : 'border-stone-100 bg-stone-50/50 hover:bg-stone-50'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-lg font-extrabold text-stone-900 leading-tight">
                      {act.title}
                    </h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${
                      act.category === 'social' ? 'bg-indigo-100 text-indigo-800' :
                      act.category === 'health' ? 'bg-red-150 text-red-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {act.category === 'social' ? '社交茶聚' :
                       act.category === 'health' ? '健康养生' : '科普教学'}
                    </span>
                  </div>

                  <p className="text-stone-500 font-medium text-sm mt-1">
                    {act.desc}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {act.tags.map(tag => (
                      <span key={tag} className="bg-stone-200 text-stone-700 text-xs px-2 py-0.5 rounded-md font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-200/50 flex items-center justify-between text-base">
                    <span className="text-stone-600 font-bold flex items-center gap-1">
                      <MapPin className="h-4 w-4 stroke-[2.5]" />
                      {act.location} · {act.time}
                    </span>
                    
                    {act.isRegistered ? (
                      <span className="text-green-700 font-bold bg-green-150 py-1.5 px-4 rounded-xl border border-green-200 flex items-center gap-1 text-sm">
                        <Check className="h-4 w-4 stroke-[3]" />
                        报名成功
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          sfx.playSuccess();
                          onRegisterActivity(act.id);
                          triggerVoiceReadout(`报名成功！已经为您预约了【${act.title}】，时间是【${act.time}】，就在本社区【${act.location}】，请准时抵达！`);
                        }}
                        className="bg-stone-800 hover:bg-stone-900 text-white font-extrabold py-2 px-4 rounded-xl text-sm transition-all shadow-sm active:translate-y-0.5"
                      >
                        一键报名
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* RIGHT: 手机大课堂 (Smartphone Tutorial Class) */}
          <section className="bg-white rounded-3xl border-2 border-stone-200 shadow-sm p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
                <h2 className="text-xl font-bold text-stone-900 flex items-center gap-1.5">
                  <span className="text-2xl">📱</span>
                  银发手机课堂 · 自助模拟
                </h2>
                <span className="text-xs font-bold bg-stone-100 text-stone-600 px-2 py-1 rounded-lg">游戏送鸡蛋</span>
              </div>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 mb-4">
                <span className="text-amber-800 font-extrabold text-sm uppercase tracking-wider block mb-1">🎁 限时通关送礼：</span>
                <p className="text-stone-800 text-base font-semibold leading-relaxed">
                  别急别怕，跟着屏幕发光圆圈走。通过【微信视频聊天】模拟教学小考核，系统就<b>额外赠送您1枚土鸡蛋</b>！
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-amber-900 text-sm font-bold">
                  <span>不限重来</span>
                  <span>|</span>
                  <span>超大字体</span>
                  <span>|</span>
                  <span>通关有奖 +1🥚</span>
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-xl border border-stone-150">
                  <div className="bg-green-100 text-green-700 p-2 rounded-xl mt-0.5">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-stone-905">课程：学会手机视频通话</h4>
                    <span className="text-xs text-stone-500 font-bold block mt-0.5">难度：★☆☆ · 4步学成</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-stone-500 font-semibold text-sm pl-2">
                  <span>后续解锁：</span>
                  <span className="bg-stone-150 px-2 py-0.5 rounded text-[11px] text-stone-600 font-bold">网上打车</span>
                  <span className="bg-stone-150 px-2 py-0.5 rounded text-[11px] text-stone-600 font-bold">挂号就医</span>
                  <span className="bg-stone-150 px-2 py-0.5 rounded text-[11px] text-stone-600 font-bold">智能防老消诈</span>
                </div>
              </div>
            </div>

            <button
              onClick={startTeachingSim}
              className="w-full bg-stone-800 hover:bg-stone-900 text-white font-extrabold text-lg py-3.5 px-4 rounded-2xl shadow-sm transition-all mt-4 flex items-center justify-center gap-2"
            >
              <span>立即开始互动模拟</span>
              <ArrowRight className="h-5 w-5 stroke-[2.5]" />
            </button>
          </section>

        </div>

        {/* SECTION 3: NEIGHBORHOOD HELP (L邻里互助) */}
        <section className="bg-white rounded-3xl border-2 border-stone-200 shadow-sm p-6 mt-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-stone-100 pb-4 mb-4 gap-3">
            <div>
              <h2 className="text-2xl font-bold text-stone-900 flex items-center gap-2">
                <span className="text-2xl">🤝</span>
                楼栋暖心敲门 · 邻里互助
              </h2>
              <p className="text-stone-500 text-base font-semibold mt-1">
                金牌结对邻居已每日问候，急事您可以一键呼叫帮扶
              </p>
            </div>
            <button
              onClick={() => { sfx.playTap(); setShowHelpModal(true); }}
              className="bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold py-2.5 px-5 rounded-xl border border-amber-300 text-base transition-colors shrink-0"
            >
              一键发出求助呼叫
            </button>
          </div>

          <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/50 mb-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-amber-200 text-amber-900 font-extrabold rounded-full flex items-center justify-center text-xl shrink-0 border-2 border-white shadow-sm">
                秀琴
              </div>
              <div>
                <h4 className="text-lg font-black text-stone-905 flex items-center gap-2">
                  <span>对口邻居：李秀琴阿姨</span>
                  <span className="bg-green-150 text-green-700 text-xs py-0.5 px-2 rounded-full font-bold">已连续问候342天</span>
                </h4>
                <p className="text-stone-500 text-sm font-semibold mt-0.5">
                  5号楼302室 · 预备党员志愿者 · 电话: 139-****-8812
                </p>
              </div>
            </div>
            
            <button
              onClick={() => triggerVoiceReadout("已帮您直接拨打结对好邻居李秀琴阿姨的电话，李秀琴阿姨在下楼散步，10分钟后就来敲门看您啦。")}
              className="bg-white hover:bg-stone-50 text-stone-800 font-extrabold border-2 border-stone-300 py-2.5 px-4 rounded-xl flex items-center gap-2 shadow-sm text-sm"
            >
              <PhoneCall className="h-5 w-5 text-green-600" />
              <span>给李阿姨打电话</span>
            </button>
          </div>

          <p className="text-stone-500 font-bold text-sm mb-3">📍 社区邻里互助求助单：</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {neighborRequests.map(req => (
              <div key={req.id} className="p-4 bg-stone-50 rounded-xl border border-stone-200 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-black text-stone-700">【张秀兰】 楼栋：5号楼</span>
                    <span className={`text-xs font-bold py-0.5 px-2 rounded-full ${
                      req.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                      req.status === 'accepted' ? 'bg-sky-100 text-sky-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {req.status === 'pending' ? '等待接单' :
                       req.status === 'accepted' ? '已被认领' : '已解决'}
                    </span>
                  </div>
                  <h5 className="font-extrabold text-stone-850 mt-1.5 text-base">{req.title}</h5>
                  <p className="text-xs text-stone-400 mt-1">{req.time}</p>
                </div>
                
                {req.status === 'pending' && (
                  <div className="mt-3 text-xs bg-amber-50 text-amber-800 p-2 rounded-lg font-bold">
                    ⌛ 消息已发至社区互助群及子女手机，正在秒级匹配志愿者，请耐心等待。
                  </div>
                )}
                {req.status === 'accepted' && (
                  <div className="mt-3 text-xs bg-sky-50 text-sky-800 p-2 rounded-lg font-bold">
                    👤 结对大姐：{req.volunteerName} 已抢单，正在出门赶往您家！
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* EMERGENCY STICKY RED BUTTON (一键重红警应急) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 max-w-sm w-full px-4">
        {isEmergency ? (
          <div className="bg-red-650 text-white p-4 rounded-2xl shadow-2xl flex flex-col items-center text-center gap-3 border-4 border-white animate-pulse">
            <ShieldAlert className="h-10 w-10 shrink-0" />
            <div>
              <p className="text-xl font-black uppercase tracking-wider">🚨 紧急警报已拉响！</p>
              <p className="text-sm font-bold text-red-100 mt-1">
                居委会医生、小区保安、结对志愿者李秀琴大姐、以及您的子女已收到高精度红警定位。
              </p>
            </div>
            <button
              onClick={() => { sfx.playTap(); triggerEmergency(false); }}
              className="bg-white text-red-700 font-extrabold py-2 px-6 rounded-xl text-base shadow"
            >
              误触，一键取消警报
            </button>
          </div>
        ) : sosCountdown !== null ? (
          <div className="bg-red-650 text-white p-6 rounded-2xl shadow-2xl flex flex-col items-center justify-center text-center gap-4 border-2 border-white">
            <span className="text-lg font-extrabold uppercase tracking-wide animate-ping text-yellow-300">!!! 紧急警报倒计时 !!!</span>
            <div className="text-5xl font-black font-mono">{sosCountdown}</div>
            <p className="text-sm text-red-100 font-semibold leading-snug">
              倒计时结束，将向整个居委会网格管理群、微信紧急群及子女拨打高音音讯电话！
            </p>
            <button
              onClick={cancelSOS}
              className="bg-white text-stone-900 font-extrabold py-2.5 px-6 rounded-xl hover:bg-stone-100 text-base"
            >
              按错了，点击立刻取消
            </button>
          </div>
        ) : (
          <button
            onClick={handleSOSClick}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-xl py-4.5 px-6 rounded-2xl shadow-xl flex items-center justify-center gap-3 hover:scale-102 transition-transform border-4 border-white"
          >
            <ShieldAlert className="h-8 w-8 text-white animate-bounce" />
            <span>🚨 遇到危险 一键求助 🚨</span>
          </button>
        )}
      </div>

      {/* MODAL 1: COMMUNITY EGG EXCHANGE DIALOG (去兑换) */}
      <AnimatePresence>
        {showRedemption && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-md w-full border-2 border-amber-300 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center border-b border-amber-100 pb-3 mb-4">
                <h3 className="text-xl font-extrabold text-stone-900 flex items-center gap-1">
                  <span>🥚 社区新鲜土鸡蛋兑换券</span>
                </h3>
                <button onClick={() => { sfx.playTap(); setShowRedemption(false); }} className="text-stone-400 p-1 hover:bg-stone-100 rounded">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="bg-amber-50 rounded-2xl p-5 border-2 border-dashed border-amber-250 text-center mb-5">
                <span className="text-stone-500 font-bold block text-sm">兑换人姓名：张秀兰</span>
                <span className="text-xs bg-amber-100 border border-amber-200 px-3 py-0.5 rounded-full inline-block text-amber-800 font-bold mt-1.5">拉门窗帘行动奖励</span>
                
                <h4 className="text-stone-905 font-black text-2xl mt-4 leading-tight">
                  本月累计可换大鸡蛋：
                </h4>
                <div className="mt-2 text-4xl font-extrabold text-amber-700 flex items-center justify-center gap-2">
                  <span>🥚 x {totalEggs}</span>
                  <span className="text-stone-300">|</span>
                  <span className="text-xl text-stone-600">约 {Math.floor(totalEggs / 12)} 盒(12只/盒)</span>
                </div>

                {/* Simulated Stamp print */}
                <div className="bg-white p-4 rounded-xl border border-stone-200 mt-5 shadow-inner flex flex-col items-center">
                  <span className="text-[10px] text-stone-400 font-mono tracking-widest block mb-2">SCAN BARCODE AT DESK</span>
                  
                  {/* Simplified mock high contrast barcode block */}
                  <div className="flex gap-[2px] h-12 w-48 bg-stone-900 items-stretch justify-center p-1 px-3">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div 
                        key={i} 
                        className="bg-white" 
                        style={{ width: `${(i % 3 === 0 ? 4 : i % 2 === 0 ? 1 : 2)}px` }}
                      ></div>
                    ))}
                  </div>
                  <span className="text-xs text-stone-500 font-mono mt-2 font-bold select-all">VIP-EGG-202605-XIULAN</span>
                </div>
              </div>

              <div className="space-y-3 font-semibold text-stone-700 text-sm">
                <p className="flex items-start gap-1.5">
                  <span className="text-amber-600 mt-1">✓</span>
                  <span>无需打印：到居委会办公室（2号楼活动中心）出示此屏幕微信卡，即可现场领取。</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <span className="text-amber-600 mt-1">✓</span>
                  <span>委托领取：子女或对口志愿者大姐李秀琴也可以带去帮忙兑换，状态同步清零。</span>
                </p>
              </div>

              <button
                onClick={() => { sfx.playTap(); setShowRedemption(false); }}
                className="w-full bg-stone-800 hover:bg-stone-900 text-white font-extrabold text-lg py-4 px-4 rounded-2xl shadow-sm transition-all mt-6"
              >
                我知道了，返回首页
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: INTERACTIVE LEARNING PHONE SIMULATOR */}
      <AnimatePresence>
        {showTeacher && (
          <div className="fixed inset-0 bg-stone-900/90 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="bg-stone-800 text-white rounded-3xl p-5 max-w-md w-full border-2 border-stone-600 shadow-2xl relative overflow-hidden"
            >
              <div className="flex justify-between items-center border-b border-stone-700 pb-3 mb-4">
                <h3 className="text-lg font-extrabold flex items-center gap-1.5 text-yellow-300">
                  <Sparkles className="h-5 w-5 stroke-[2.5]" />
                  <span>手机模拟练习：跟王阿姨视频通话</span>
                </h3>
                <button
                  onClick={() => { sfx.playTap(); setShowTeacher(false); setTeacherStep(0); }}
                  className="text-stone-400 p-1 hover:bg-stone-700 rounded"
                >
                  <X className="h-6 w-6 text-white" />
                </button>
              </div>

              {/* Progress Stepper */}
              <div className="flex gap-1.5 items-center mb-4">
                {[1, 2, 3, 4].map((stepNum) => (
                  <div 
                    key={stepNum}
                    className={`h-2 rounded-full flex-1 ${
                      teacherStep === 5 ? 'bg-green-500' :
                      stepNum < teacherStep ? 'bg-amber-400' :
                      stepNum === teacherStep ? 'bg-amber-500 animate-pulse' : 'bg-stone-700'
                    }`}
                  ></div>
                ))}
                <span className="text-xs font-mono font-bold text-stone-400 pl-1">
                  {teacherStep === 5 ? '通关！' : `步骤 ${teacherStep}/4`}
                </span>
              </div>

              {/* PHONE VIEWPORT MOCKUP */}
              <div className="bg-stone-950 rounded-2xl border-4 border-stone-700 p-3 min-h-[360px] relative overflow-hidden flex flex-col justify-between">
                
                {/* STEP 1: CHOOSE CONTACT */}
                {teacherStep === 1 && (
                  <div className="flex flex-col flex-grow justify-between text-center">
                    <p className="bg-stone-900 p-2.5 rounded-lg text-amber-300 font-bold text-base leading-normal mb-3">
                      第一步面：微信里找头像。在微信界面中，点击绿色亮圈选中的<b>王阿姨聊天框</b>。
                    </p>
                    
                    {/* Simulated WeChat Chatlist */}
                    <div className="space-y-2 text-left flex-1 flex flex-col justify-center">
                      <div className="p-3 bg-stone-900 rounded-xl relative border border-stone-750 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 bg-indigo-200 text-indigo-900 rounded-lg flex items-center justify-center font-bold text-sm">
                            爱群
                          </div>
                          <div>
                            <p className="font-extrabold text-stone-300 text-sm">三号楼业主交流群 (3)', </p>
                            <p className="text-xs text-stone-500 font-semibold">[李阿姨]: 好的我知道了</p>
                          </div>
                        </div>
                        <span className="text-xs text-stone-500 font-semibold">08:12</span>
                      </div>

                      {/* Golden glowing targets! */}
                      <div 
                        onClick={() => handleTeacherStepNext(2)}
                        className="p-3 bg-stone-900 rounded-xl relative border-2 border-amber-400 flex items-center justify-between cursor-pointer hover:bg-stone-850 animate-pulse bg-gradient-to-r from-amber-900/25 to-stone-900 shadow-inner"
                      >
                        {/* Target halo glow */}
                        <div className="absolute inset-0 rounded-lg border-2 border-dashed border-amber-300 animate-ping absolute opacity-55"></div>
                        <div className="flex items-center gap-2 z-10">
                          <div className="w-10 h-10 bg-yellow-200 text-yellow-900 rounded-lg flex items-center justify-center font-black text-sm">
                            王姨
                          </div>
                          <div>
                            <p className="font-black text-white text-base">502 王秀琴阿姨 · 邻居</p>
                            <p className="text-xs text-yellow-300 font-bold">状态：在线、可通话</p>
                          </div>
                        </div>
                        <span className="text-xs text-yellow-200 font-mono font-bold shrink-0 z-10 px-2 py-0.5 bg-yellow-905 rounded-full animate-bounce">👈 点我</span>
                      </div>

                      <div className="p-3 bg-stone-900 rounded-xl cursor-not-allowed opacity-40 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 bg-sky-200 text-sky-900 rounded-lg flex items-center justify-center font-bold text-sm">
                            小明
                          </div>
                          <div>
                            <p className="font-extrabold text-stone-300 text-sm">大孙子小明 (子女)</p>
                            <p className="text-xs text-stone-500 font-semibold">今天去学校听课</p>
                          </div>
                        </div>
                        <span className="text-xs text-stone-500 font-semibold">昨天</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: TAP THE PLUS ICON */}
                {teacherStep === 2 && (
                  <div className="flex flex-col flex-grow justify-between">
                    <p className="bg-stone-900 p-2.5 rounded-lg text-amber-300 font-bold text-base leading-normal text-center">
                      第二步面：点‘＋’。聊天框打开啦，点击右下角闪烁绿色边框的<b>加号小圆圈</b>。
                    </p>
                    
                    {/* Mock chat conversation screen */}
                    <div className="flex-1 flex flex-col justify-end p-2 gap-2 text-sm">
                      <div className="self-start bg-stone-800 text-white rounded-xl p-2.5 max-w-[80%] font-semibold">
                        张姐今天签到了吗？晚上咱一块吃饺子。
                      </div>
                      <div className="self-end bg-green-700 text-white rounded-xl p-2.5 max-w-[80%] font-semibold">
                        王妹，我早晨已经签过领鸡蛋了。
                      </div>
                    </div>

                    {/* Bottom chat input mockup with glowing action */}
                    <div className="mt-3 pt-2 border-t border-stone-800 flex items-center justify-between gap-2">
                      <div className="bg-stone-900 flex-1 p-2 rounded-xl text-stone-500 font-bold text-sm">
                        输入发送信息
                      </div>
                      
                      {/* Plus target glowing circle */}
                      <button 
                        onClick={() => handleTeacherStepNext(3)}
                        className="w-11 h-11 rounded-full border-2 border-amber-400 bg-amber-500 text-stone-950 font-black text-lg flex items-center justify-center cursor-pointer animate-bounce relative shrink-0"
                      >
                        <div className="absolute inset-x-0 inset-y-0 rounded-full border-2 border-yellow-300 animate-ping absolute opacity-60"></div>
                        <span className="relative z-10">+</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: SELECT VIDEO CALL CALL */}
                {teacherStep === 3 && (
                  <div className="flex flex-col flex-grow justify-between">
                    <p className="bg-stone-900 p-2.5 rounded-lg text-amber-300 font-bold text-base leading-normal text-center">
                      第三步：点击视频菜单。在最顶端黄色闪烁一格里，点击 <b>‘视频通话’</b> 选项。
                    </p>
                    
                    {/* Mock grid menu bottom */}
                    <div className="flex-1 flex flex-col justify-end">
                      <div className="bg-stone-900 p-4 rounded-xl border border-stone-805 grid grid-cols-4 gap-3 text-center">
                        
                        <div className="opacity-40 p-2 flex flex-col items-center gap-1">
                          <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-lg">📁</div>
                          <span className="text-xs">发照片</span>
                        </div>

                        {/* Glowing Video Target */}
                        <div 
                          onClick={() => handleTeacherStepNext(4)}
                          className="p-2 flex flex-col items-center gap-1 border-2 border-amber-400 bg-amber-950/40 rounded-2xl cursor-pointer animate-pulse grow relative"
                        >
                          <div className="absolute inset-0 rounded-2xl border-2 border-dashed border-amber-300 animate-ping opacity-45"></div>
                          <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center text-xl z-10">
                            🎥
                          </div>
                          <span className="text-xs text-yellow-300 font-black z-10">视频通话</span>
                        </div>

                        <div className="opacity-40 p-2 flex flex-col items-center gap-1">
                          <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-lg">📍</div>
                          <span className="text-xs">发定位</span>
                        </div>

                        <div className="opacity-40 p-2 flex flex-col items-center gap-1">
                          <div className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-lg">🏮</div>
                          <span className="text-xs">群发红包</span>
                        </div>

                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: CONFIRM BUTTON */}
                {teacherStep === 4 && (
                  <div className="flex flex-col flex-grow justify-between text-center items-center">
                    <p className="bg-stone-900 p-2.5 rounded-lg text-amber-300 font-bold text-base leading-normal w-full">
                      最后：确定大字。最后，点击底部的绿色条幅<b>‘视频通话’</b>。
                    </p>
                    
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-3 gap-2">
                      <span className="text-5xl">👵 📞 👵</span>
                      <p className="text-stone-300 font-bold text-lg">即将向 王秀琴阿姨 发送音视频请求</p>
                    </div>

                    {/* CONFIRM CTA ROW */}
                    <div className="w-full bg-stone-900 p-3 rounded-xl border border-stone-800 flex flex-col gap-2">
                      <button
                        onClick={() => handleTeacherStepNext(5)}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-extrabold py-3.5 px-4 rounded-xl text-base flex items-center justify-center gap-2 animate-bounce cursor-pointer relative"
                      >
                        <div className="absolute inset-0 rounded-xl border-2 border-dashed border-yellow-300 animate-ping opacity-50"></div>
                        <span>🎥 视频通话</span>
                      </button>
                      <button
                        onClick={() => { triggerVoiceReadout("重来吧，没关系"); setTeacherStep(1); }}
                        className="w-full text-stone-400 font-bold py-1.5 px-4 text-xs"
                      >
                        取消并重试
                      </button>
                    </div>
                  </div>
                )}

                {/* REWARD PAGE / SUCCESS */}
                {teacherStep === 5 && (
                  <div className="flex flex-col flex-grow h-full justify-between items-center text-center p-2">
                    <div className="my-auto flex flex-col items-center">
                      <span className="text-6xl animate-bounce filter drop-shadow">🎉</span>
                      <h4 className="text-2xl font-black text-yellow-300 mt-3">恭喜张阿姨！小试即过关</h4>
                      <p className="text-stone-300 font-bold text-base mt-2 leading-relaxed">
                        您学会了给王阿姨打微信视频！在真实微信中也是这样点哦，快给儿女也打一个试试！
                      </p>

                      {/* Sparking rewards container */}
                      <div className="bg-amber-900/40 p-5 rounded-2xl border-2 border-amber-400 mt-5 shadow-inner">
                        <p className="text-amber-300 font-extrabold text-sm uppercase">🎁 本通关额外奖赏</p>
                        <div className="flex items-center gap-2 justify-center mt-2.5">
                          <span className="text-4xl filter drop-shadow">🥚</span>
                          <span className="text-3xl font-black text-white">+1 颗</span>
                        </div>
                        <span className="bg-amber-600 font-bold text-xs text-white px-2 py-1 rounded-full inline-block mt-3">
                          金蛋日历已自动添加 1 粒蛋
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => { sfx.playTap(); setShowTeacher(false); setTeacherStep(0); }}
                      className="w-full bg-yellow-400 text-stone-900 font-black py-3.5 rounded-2xl text-lg transition-transform hover:scale-[1.03]"
                    >
                      开心！收下奖励并返回
                    </button>
                  </div>
                )}

              </div>
              
              <p className="text-xs text-stone-500 font-bold text-center mt-2">
                智能模拟教学器 · 对口支持空巢老人无障碍自学
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: HELP DIALOG */}
      <AnimatePresence>
        {showHelpModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-md w-full border-2 border-stone-200 shadow-2xl"
            >
              <div className="flex justify-between items-center border-b border-stone-100 pb-3 mb-4">
                <h3 className="text-xl font-extrabold text-stone-900 flex items-center gap-1">
                  <span>💁 提交楼栋邻里互助求助</span>
                </h3>
                <button onClick={() => { sfx.playTap(); setShowHelpModal(false); }} className="text-stone-400 p-1 hover:bg-stone-100 rounded">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-stone-600 text-base font-bold">请选择您需要帮助的类型：</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'buy', label: '📋 需要代买菜', desc: '捎带两把绿叶菜' },
                    { id: 'clean', label: '🧹 卫生大扫除', desc: '厨房打理或拖地' },
                    { id: 'companion', label: '💬 寂寞想聊天', desc: '志愿者陪着嗑嗑家常' },
                    { id: 'device', label: '💻 手机不会调', desc: '挂号网购看电视' }
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => { sfx.playTap(); setSelectedHelpType(item.id as any); }}
                      className={`p-3 rounded-2xl text-left border-2 transition-all ${
                        selectedHelpType === item.id 
                          ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-200' 
                          : 'border-stone-100 bg-stone-50 hover:bg-stone-100'
                      }`}
                    >
                      <p className="font-extrabold text-stone-900 text-base">{item.label}</p>
                      <p className="text-xs text-stone-500 mt-1">{item.desc}</p>
                    </button>
                  ))}
                </div>

                {selectedHelpType && (
                  <div className="mt-3">
                    <label className="text-stone-600 text-sm font-bold block mb-1">补充留言（选填，字数大字）：</label>
                    <textarea 
                      className="w-full text-base p-3 border-2 border-stone-200 rounded-xl focus:border-amber-400 focus:outline-none"
                      rows={3}
                      placeholder="比如：帮我带一斤黄瓜、一袋面粉。李阿姨在吗？"
                      value={customHelpDesc}
                      onChange={(e) => setCustomHelpDesc(e.target.value)}
                    ></textarea>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowHelpModal(false)}
                  className="flex-1 text-stone-500 font-extrabold py-3 border border-stone-300 rounded-xl hover:bg-stone-50 text-base"
                >
                  取消返回
                </button>
                <button
                  onClick={submitHelpRequest}
                  disabled={!selectedHelpType}
                  className="flex-1 bg-amber-600 text-white font-extrabold py-3 rounded-xl hover:bg-amber-700 text-base disabled:opacity-50"
                >
                  确认发出求助
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
