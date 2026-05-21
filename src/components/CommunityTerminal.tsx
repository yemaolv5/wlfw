import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, Users, Calendar, Gift, Check, Clock, Eye, AlertTriangle, UserPlus, FileText, CheckCircle2, ChevronRight, HelpCircle
} from 'lucide-react';
import { CheckInDay, NeighborHelp, RedemptionRecord } from '../types';
import { sfx } from '../utils/audio';

interface CommunityTerminalProps {
  checkInDays: CheckInDay[];
  neighborRequests: NeighborHelp[];
  onAcceptHelp: (id: string, name: string) => void;
  redemptions: RedemptionRecord[];
  onReleaseEggs: (id: string) => void;
  isEmergency: boolean;
  triggerEmergency: (active: boolean) => void;
  totalEggs: number;
  elderName: string;
}

export default function CommunityTerminal({
  checkInDays,
  neighborRequests,
  onAcceptHelp,
  redemptions,
  onReleaseEggs,
  isEmergency,
  triggerEmergency,
  totalEggs,
  elderName
}: CommunityTerminalProps) {
  const [filter, setFilter] = useState<'all' | 'high-risk'>('all');
  const [selectedLog, setSelectedLog] = useState<string | null>(null);

  // Stats calculate
  const totalSeniors = 230;
  const highRiskSeniors = 42;
  const todayCheckedCount = checkInDays.find(d => d.isToday)?.isCheckedIn ? 39 : 38;
  const remainingOfficeEggs = 268;

  const handleResolveSOS = () => {
    sfx.playSuccess();
    triggerEmergency(false);
    alert('✅ 突发警报已顺利处置。已归档至张秀兰健康安全数字档案，本次响应时长 1分24秒。');
  };

  return (
    <div className="bg-slate-900 min-h-screen pb-24 text-slate-100 font-sans selection:bg-amber-550/20">
      
      {/* Top Professional Control bar */}
      <div className="bg-slate-950 border-b border-slate-805 sticky top-0 z-30 py-4 shadow-xl">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full text-xs font-bold border border-amber-500/20 flex items-center gap-1.5">
                <span className="h-2 w-2 bg-amber-400 rounded-full animate-ping"></span>
                五里牌街道 · 社区智慧康养后台中枢
              </span>
            </div>
            <h1 className="text-2xl font-black text-white mt-1">智慧微网格养老大屏管理系统</h1>
          </div>
          
          <div className="flex gap-2">
            <span className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl text-xs font-bold">
              网格：5号住宅区栋群
            </span>
            <span className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl text-xs font-bold text-green-400">
              数据连接: 正常
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-6">

        {/* 1. EMERGENCY TOP WARNING BLOCK (当长红SOS警报突发) */}
        <AnimatePresence>
          {isEmergency && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-red-600 outline outline-4 outline-red-400 p-5 rounded-2xl mb-6 shadow-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4 z-25 text-white"
            >
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-full animate-ping shrink-0">
                  <ShieldAlert className="h-10 w-10 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase tracking-wider">🚨 发现高危紧急预警弹窗！</h3>
                  <p className="text-sm font-bold text-red-100 mt-1 leading-normal">
                    5号楼401 独居老人 <b>【{elderName}】</b> 触发一键SOS红警！床头心率波雷达数值显示正常，疑似跌倒或突发不适，子女已被平台自动同步呼叫。
                  </p>
                </div>
              </div>
              <div className="flex gap-3 shrink-0">
                <button
                  onClick={() => {
                    sfx.playTap();
                    alert('已呼通志愿者【李秀琴阿姨 (302室)】！她已确认上门敲门查看。');
                  }}
                  className="bg-slate-900 border border-slate-700 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-sm"
                >
                  呼叫对口志愿者李秀琴
                </button>
                <button
                  onClick={handleResolveSOS}
                  className="bg-white text-red-700 font-extrabold py-2.5 px-5 rounded-xl text-sm transition-transform hover:scale-105"
                >
                  已到场查探，解除警报
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2. CORE DASHBOARD METRICS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-805">
            <span className="text-slate-400 text-xs font-bold block uppercase">总注册长者人数</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-black text-white">{totalSeniors}</span>
              <span className="text-xs text-slate-500 font-black">人</span>
            </div>
            <p className="text-[10px] text-slate-500 font-semibold mt-1">占比全街总人口：18.4%</p>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850">
            <span className="text-slate-400 text-xs font-bold block uppercase">重点监护独居老人</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-black text-amber-550 text-yellow-400">{highRiskSeniors}</span>
              <span className="text-xs text-slate-500 font-black">人</span>
            </div>
            <p className="text-[10px] text-amber-500/80 font-semibold mt-1">均已完成网格红卡标记</p>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850">
            <span className="text-slate-400 text-xs font-bold block uppercase">本日窗帘签到率</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-black text-green-400">{((todayCheckedCount/highRiskSeniors)*100).toFixed(1)}%</span>
              <span className="text-xs text-slate-505 font-black">{todayCheckedCount} / {highRiskSeniors}</span>
            </div>
            <p className="text-[10px] text-green-500/80 font-semibold mt-1">未拉帘签到已由网格跟进</p>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850">
            <span className="text-slate-400 text-xs font-bold block uppercase">社区本月总备蛋库存</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl font-black text-blue-400">{remainingOfficeEggs}</span>
              <span className="text-xs text-slate-550 font-black">枚</span>
            </div>
            <p className="text-[10px] text-blue-500/80 font-semibold mt-1">已累计回购乡村土蛋 500枚</p>
          </div>
        </div>

        {/* 3. DOUBLE SECTIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: MONITORING GRID (长者平安指数列表与窗帘打卡率) */}
          <div className="lg:col-span-8 bg-slate-950 rounded-2xl border border-slate-805 p-5 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-4 mb-4 gap-2">
              <div>
                <dt className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></span>
                  微网格长者一览及本日平安（窗帘行动）状态
                </dt>
                <dd className="text-xs text-slate-500 mt-1 font-semibold">
                  显示5号楼及结对子重点名单，绿色代表早上10点拉开窗帘成功
                </dd>
              </div>

              <div className="flex bg-slate-800 p-1 rounded-xl text-xs font-semibold gap-1 shrink-0">
                <button
                  onClick={() => { sfx.playTap(); setFilter('all'); }}
                  className={`py-1 px-3 rounded-lg ${filter === 'all' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}
                >
                  全部 5 栋 ({totalSeniors}户)
                </button>
                <button
                  onClick={() => { sfx.playTap(); setFilter('high-risk'); }}
                  className={`py-1 px-3 rounded-lg ${filter === 'high-risk' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}
                >
                  重点独居 (12户)
                </button>
              </div>
            </div>

            {/* Simulated Seniors List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              
              {/* Grandma State (Our focus elder) */}
              <div className="bg-slate-900 border-2 border-amber-500/40 p-4 rounded-xl flex flex-col justify-between hover:bg-slate-850 transition-colors">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-base">张秀兰 (76岁) · ⭐</h4>
                      <p className="text-xs text-slate-505 font-semibold mt-0.5">5号楼1单元401 · 独居高龄</p>
                    </div>
                    {checkInDays.find(d => d.isToday)?.isCheckedIn ? (
                      <span className="bg-green-500/10 text-green-400 font-semibold border border-green-500/20 text-[10px] px-2 py-0.5 rounded-full">
                        已拉帘·早安签到
                      </span>
                    ) : (
                      <span className="bg-orange-500/10 text-orange-400 font-semibold border border-orange-505/20 text-[10px] px-2 py-0.5 rounded-full animate-pulse">
                        ⌛ 起床未拉帘
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 mt-3 font-semibold">
                    结对志愿者：李秀琴阿姨 (5-302, 已结对342天)
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-bold">
                    本月共攒蛋: <b className="text-amber-400 font-black font-mono text-sm">{totalEggs}</b> 粒
                  </span>
                  
                  <span className="text-slate-450 font-bold bg-slate-800 px-2 py-0.5 rounded">
                    网格结对: 极佳
                  </span>
                </div>
              </div>

              {/* Elder 2 (Mock for context) */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col justify-between opacity-80">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-base text-slate-350">王大爷 (82岁)</h4>
                      <p className="text-xs text-slate-505 font-semibold mt-0.5">5号楼2单元302 · 空巢慢病</p>
                    </div>
                    <span className="bg-green-500/10 text-green-400 font-semibold border border-green-500/20 text-[10px] px-2 py-0.5 rounded-full">
                      已拉帘·早安签到
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-3 font-semibold">
                    结对志愿者：张建林大爷 (党员志愿者)
                  </p>
                </div>
                <div className="mt-4 pt-3.5 border-t border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-bold">本月共攒蛋: <b className="text-amber-400 font-black">21</b> 粒</span>
                  <span className="text-slate-550 font-semibold bg-slate-800 px-2 py-0.5 rounded">
                    网格结对: 白卡
                  </span>
                </div>
              </div>

              {/* Elder 3 (Mock for context) */}
              <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl flex flex-col justify-between opacity-80">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-base text-slate-350">徐奶奶 (79岁)</h4>
                      <p className="text-xs text-slate-505 font-semibold mt-0.5">5号楼3单元102 · 生意伤残</p>
                    </div>
                    <span className="bg-green-500/10 text-green-400 font-semibold border border-green-505/20 text-[10px] px-2 py-0.5 rounded-full">
                      已拉帘·早安签到
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-3 font-semibold">
                    结对志愿者：小李 (社区干事)
                  </p>
                </div>
                <div className="mt-4 pt-3.5 border-t border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-bold">本月共攒蛋: <b className="text-amber-400 font-black">11</b> 粒</span>
                  <span className="text-slate-550 font-semibold bg-slate-800 px-2 py-0.5 rounded">
                    网格结对: 极佳
                  </span>
                </div>
              </div>

              {/* Elder 4 (Pending simulation) */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col justify-between hover:bg-slate-850 transition-colors">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-base">钱大爷 (74岁)</h4>
                      <p className="text-xs text-slate-505 font-semibold mt-0.5">5号楼2单元501 · 空巢独居</p>
                    </div>
                    <span className="bg-orange-500/10 text-orange-400 font-semibold border border-orange-500/20 text-[10px] px-2 py-0.5 rounded-full animate-pulse">
                      ⌛ 起床未拉帘
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-3 font-semibold">
                    结对志愿者：孙大姐 (社区党支部成员)
                  </p>
                </div>
                <div className="mt-4 pt-3.5 border-t border-slate-801 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-bold">本月共攒蛋: <b className="text-amber-400 font-black">15</b> 粒</span>
                  
                  <button 
                    onClick={() => {
                      sfx.playTap();
                      alert('已触发【一键网格一分钟敲门】！党员大姐孙桂珍已接收探望单，将直接前往钱大爷门前核查。');
                    }}
                    className="bg-orange-500/20 hover:bg-orange-500 text-orange-300 hover:text-white py-1 px-3 rounded text-[11px] font-bold"
                  >
                    派单去敲门派单
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COL: MONTH-END EGG REDEMPTION PANEL (月末兑换鸡蛋台账) */}
          <div className="lg:col-span-4 bg-slate-950 rounded-2xl border border-slate-805 p-5 shadow-sm space-y-6">
            
            {/* 月末兑换金币鸡蛋后台清零柜 */}
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <h3 className="font-extrabold text-white text-base flex items-center gap-1.5">
                  <Gift className="h-5 w-5 text-amber-500" />
                  月末鸡蛋实物发放台账
                </h3>
                <span className="text-[10px] bg-amber-500/15 text-yellow-300 font-bold px-2 py-0.5 rounded-sm">
                  兑换清零台账
                </span>
              </div>

              <p className="text-xs text-slate-450 leading-relaxed font-semibold mb-4">
                老人点击‘兑换券’后，子女或对口志愿者大姐代表前来进行兑换登记。核对手机核销编码后，核准并点击下方【发放柴鸡蛋】。
              </p>

              <div className="space-y-3.5">
                {redemptions.length === 0 ? (
                  <div className="p-4 bg-slate-900 border border-slate-800 text-center rounded-xl text-slate-400 text-xs italic font-medium">
                    📭 暂无线上预提交兑换券记录。<br />
                    （老人才积满鸡蛋，或子女刚刚暂未点击申请兑换）
                  </div>
                ) : (
                  redemptions.map(rec => (
                    <div 
                      key={rec.id} 
                      className={`p-3.5 rounded-xl border transition-all ${
                        rec.status === 'released' 
                          ? 'bg-slate-900/60 border-slate-800 opacity-60' 
                          : 'bg-amber-950/20 border-amber-500/30'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold text-white text-sm">{rec.elderName} （独居档案）</p>
                          <p className="text-[10px] text-slate-500 font-mono mt-0.5">验证码: {rec.id}</p>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          rec.status === 'released' 
                            ? 'bg-slate-800 text-slate-400' 
                            : 'bg-amber-500 text-slate-950 font-black animate-pulse'
                        }`}>
                          {rec.status === 'released' ? '实物已领·清零完毕' : '待自提'}
                        </span>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between bg-slate-900/40 p-2.5 rounded-lg border border-slate-800">
                        <span className="text-xs text-slate-400 font-bold">待发放土鸡蛋实物：</span>
                        <span className="text-amber-400 font-black text-sm">🥚 {rec.eggCount} 鲜蛋</span>
                      </div>

                      {rec.status !== 'released' && (
                        <div className="mt-3.5 flex gap-1.5">
                          <button
                            onClick={() => {
                              sfx.playSuccess();
                              onReleaseEggs(rec.id);
                            }}
                            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-2 px-3 rounded-lg text-xs w-full transition-colors flex items-center justify-center gap-1"
                          >
                            <Check className="h-4.5 w-4.5 stroke-[3.5]" />
                            <span>确认自存兑换 · 确认发放</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* NEIGHBOR HELP INTERACTION DISPATCHING */}
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <h3 className="font-extrabold text-white text-base">
                  🤝 邻里帮扶·待匹配事件响应
                </h3>
                <span className="text-xs bg-slate-800 border border-slate-700 font-black px-2 py-0.5 rounded text-slate-350">
                  微工单
                </span>
              </div>

              <div className="space-y-3">
                {neighborRequests.filter(r => r.status === 'pending').length === 0 ? (
                  <p className="text-slate-500 font-medium text-xs italic text-center p-3 bg-slate-900 rounded-xl">
                    无待接单的邻里求助。
                  </p>
                ) : (
                  neighborRequests.filter(r => r.status === 'pending').map(req => (
                    <div key={req.id} className="p-3.5 bg-slate-900 rounded-xl border border-slate-805 space-y-3">
                      <div>
                        <div className="flex justify-between text-xs text-slate-400 font-bold">
                          <span>张秀兰 (5栋401)</span>
                          <span>{req.time}</span>
                        </div>
                        <h4 className="font-extrabold text-white text-sm mt-1">{req.title}</h4>
                        <p className="text-xs text-slate-400 mt-0.5">内容：{req.desc}</p>
                      </div>

                      <button
                        onClick={() => {
                          sfx.playSuccess();
                          onAcceptHelp(req.id, '党员大姐姐孙桂珍');
                        }}
                        className="w-full bg-slate-800 hover:bg-slate-755 text-stone-200 hover:text-white font-bold py-1.5 rounded-lg text-xs border border-slate-700 block text-center"
                      >
                        一键指派党员志愿者(孙桂珍)抢单
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* ADMIN TRIGGER TESTING BOX */}
            <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800">
              <span className="text-slate-40 w-max text-[10px] bg-slate-800 text-slate-350 px-2.5 py-0.5 rounded font-black block mb-2">测试与系统还原</span>
              <p className="text-slate-400 text-xs my-1 font-semibold leading-relaxed">
                开发者/评审功能：您可以测试在老人端触发SOS在后台的变化；也可以在下方【一键系统初始化】还原默认状态，方便体验拉帘效果。
              </p>
              
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => {
                    sfx.playWarning();
                    triggerEmergency(true);
                  }}
                  className="bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold py-2 px-3 rounded-lg text-xs border border-red-500/30 flex-1"
                >
                  模拟触发SOS红警
                </button>
                <button
                  onClick={() => {
                    sfx.playTap();
                    window.location.reload();
                  }}
                  className="bg-slate-800 hover:bg-slate-750 text-slate-300 font-bold py-2 px-3 rounded-lg text-xs border border-slate-700 flex-1"
                >
                  一键刷新还原
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
