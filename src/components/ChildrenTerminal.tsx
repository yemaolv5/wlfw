import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Sun, ShieldCheck, Moon, RefreshCw, Send, PhoneCall, Gift, MessageCircle, AlertCircle, MapPin
} from 'lucide-react';
import { CheckInDay, NeighborHelp, RedemptionRecord } from '../types';
import { sfx } from '../utils/audio';

interface ChildrenTerminalProps {
  checkInDays: CheckInDay[];
  neighborRequests: NeighborHelp[];
  totalEggs: number;
  addBonusEgg: () => void;
  redemptions: RedemptionRecord[];
  requestRedemption: (count: number) => void;
}

export default function ChildrenTerminal({
  checkInDays,
  neighborRequests,
  totalEggs,
  addBonusEgg,
  redemptions,
  requestRedemption
}: ChildrenTerminalProps) {
  const [giftMsg, setGiftMsg] = useState('');
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [historyTab, setHistoryTab] = useState<'safety' | 'health'>('safety');

  // Verify status today
  const isCheckedInToday = checkInDays.find(d => d.isToday)?.isCheckedIn || false;

  const handleSendGiftEgg = () => {
    sfx.playSuccess();
    addBonusEgg();
    setShowGiftModal(false);
    setGiftMsg('');
    alert(`💐 投喂爱心鸡蛋已寄出！恭喜妈妈获得 1 枚暖心赠蛋！`);
  };

  const handleApplyRedeem = () => {
    sfx.playSuccess();
    requestRedemption(totalEggs);
    alert(`🎟️ 已向居委会提交线上带兑换申请！系统生成代兑验证码，子女可凭码替父母去二号楼活动室领蛋，状态稍后由社区人员手工清零。`);
  };

  return (
    <div className="bg-stone-50 min-h-screen pb-24 text-stone-800 font-sans selection:bg-emerald-100">
      
      {/* Upper Status Banner */}
      <div className="bg-white border-b border-stone-200 sticky top-0 z-10 py-4 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <span className="text-xs bg-emerald-100 text-emerald-850 px-2 py-0.5 rounded-full font-bold border border-emerald-200">
              远程监护 · 暖心子女端
            </span>
            <h1 className="text-2xl font-black text-stone-900 mt-2 flex items-center gap-2">
              <span>母亲：张秀兰（独居，5号楼401）</span>
            </h1>
          </div>
          <div className="flex items-center gap-2 font-bold text-sm bg-stone-100 p-1.5 rounded-xl border border-stone-200">
            <span>数据同步时间：刚刚</span>
            <button 
              onClick={() => { sfx.playTap(); }}
              className="p-1.5 bg-white hover:bg-stone-50 text-stone-600 rounded-lg shadow-sm border border-stone-200"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-6">
        
        {/* BIG HERO: TODAY'S SAFETY COMFORT INDEX */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="md:col-span-2 bg-gradient-to-br from-emerald-600 to-green-700 text-white rounded-3xl p-6 shadow-md relative overflow-hidden">
            <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center">
              <ShieldCheck className="h-48 w-48 -mr-12" />
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider">🔒 窗帘行动守护中</span>
              <span className="h-2 w-2 bg-green-300 rounded-full animate-ping"></span>
            </div>

            <h2 className="text-3xl font-black">今日拉帘平安：已确认</h2>
            <p className="text-emerald-100 font-semibold text-base mt-2">
              妈妈在今早 <b>07:35</b> 分拉开了卧室窗帘并点触平安签到。网格大姐姐李秀琴今天早上9点已完成门口巡视（窗帘开启，屋里发出收音机声，判断安全）。
            </p>

            <div className="flex gap-4 mt-6 pt-5 border-t border-white/20">
              <div>
                <span className="text-xs text-emerald-250 block font-bold">卧室空气质量</span>
                <span className="text-lg font-black mt-0.5 block">优 (PM2.5: 18)</span>
              </div>
              <div className="w-[1px] bg-white/25"></div>
              <div>
                <span className="text-xs text-emerald-250 block font-bold">房间传感器</span>
                <span className="text-lg font-black mt-0.5 block">08:42 厨房动态活跃</span>
              </div>
              <div className="w-[1px] bg-white/25"></div>
              <div>
                <span className="text-xs text-emerald-250 block font-bold">对口志愿者</span>
                <span className="text-lg font-black mt-0.5 block">李大姐已上门1次</span>
              </div>
            </div>
          </div>

          {/* RIGHT COL: THE EGG ACCUMULATOR COMPLIANCE */}
          <div className="bg-white rounded-3xl border border-stone-200 p-5 flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-xs text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md font-bold uppercase block w-max">
                🍳 签到金币游戏
              </span>
              <h3 className="font-extrabold text-stone-900 text-xl mt-3 leading-snug">
                妈妈本月已累计：
              </h3>
              
              <div className="flex items-baseline gap-1 bg-amber-50/50 p-4 rounded-2xl mt-4 border border-amber-200">
                <span className="text-4xl">🥚</span>
                <span className="text-4xl font-extrabold text-amber-700 tracking-tight">{totalEggs}</span>
                <span className="text-lg text-stone-500 font-extrabold ml-1">枚新鲜土鸡蛋</span>
              </div>

              <p className="text-xs text-stone-500 font-semibold mt-3 italic leading-normal">
                妈妈连续签到 21 天，平均每天 07:44 拉开窗帘发出平安声。蛋壳正在不断孵化奖赏中。
              </p>
            </div>

            <div className="space-y-2 mt-4">
              <button
                onClick={() => { sfx.playTap(); setShowGiftModal(true); }}
                className="w-full bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold py-2 px-3 rounded-xl text-center text-xs transition-colors flex items-center justify-center gap-1 border border-amber-300"
              >
                <Gift className="h-4 w-4" />
                <span>投喂鸡蛋 鼓励妈妈拉帘签到</span>
              </button>
              
              <button
                onClick={handleApplyRedeem}
                disabled={totalEggs === 0}
                className="w-full bg-stone-900 hover:bg-stone-950 text-white font-extrabold py-2 px-3 rounded-xl text-center text-xs transition-transform flex items-center justify-center gap-1 disabled:opacity-40"
              >
                <span>帮妈妈线上申请代换鸡蛋</span>
              </button>
            </div>
          </div>
        </div>

        {/* DOUBLE SUB-PANEL */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* LEFT: MONITOR FEED & LOGS */}
          <div className="md:col-span-8 space-y-6">
            
            {/* Health & Safety History Logs */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-stone-150 pb-3 mb-4">
                <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                  <span>📊 监护动态追踪</span>
                </h3>
                <div className="flex bg-stone-100 p-1 rounded-xl text-xs font-bold gap-1">
                  <button 
                    onClick={() => { sfx.playTap(); setHistoryTab('safety'); }}
                    className={`py-1.5 px-3.5 rounded-lg transition-all ${
                      historyTab === 'safety' ? 'bg-white shadow text-stone-905' : 'text-stone-500'
                    }`}
                  >
                    窗帘与事件
                  </button>
                  <button 
                    onClick={() => { sfx.playTap(); setHistoryTab('health'); }}
                    className={`py-1.5 px-3.5 rounded-lg transition-all ${
                      historyTab === 'health' ? 'bg-white shadow text-stone-905' : 'text-stone-500'
                    }`}
                  >
                    父母手环状态
                  </button>
                </div>
              </div>

              {historyTab === 'safety' ? (
                /* Safety event feed */
                <div className="space-y-4">
                  <div className="relative pl-6 border-l-2 border-stone-150 space-y-5">
                    
                    {/* Log item 1 */}
                    <div className="relative">
                      <span className="absolute -left-[31px] top-1 h-4 w-4 bg-green-500 rounded-full border-4 border-white shadow"></span>
                      <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200">
                        <p className="text-xs text-stone-400 font-bold">2026-05-21 08:31</p>
                        <p className="text-sm font-bold text-stone-900 mt-1">智慧大课堂学习打卡</p>
                        <p className="text-stone-600 text-xs mt-0.5">
                          妈妈成功自学课件：<b>《高倍超长微信视频通话操作》</b>。答卷合格，奖励 +1 颗鸡蛋！
                        </p>
                      </div>
                    </div>

                    {/* Log item 2 */}
                    <div className="relative">
                      <span className="absolute -left-[31px] top-1 h-4 w-4 bg-green-500 rounded-full border-4 border-white shadow"></span>
                      <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200">
                        <span className="text-xs text-stone-400 font-bold">2026-05-21 07:35</span>
                        <p className="text-sm font-bold text-stone-900 mt-1">
                          拉帘子一键平安签到
                        </p>
                        <p className="text-stone-600 text-xs mt-0.5">
                          通过母亲端App主动签到成功。
                        </p>
                      </div>
                    </div>

                    {/* Log item 3 */}
                    <div className="relative">
                      <span className="absolute -left-[31px] top-1 h-4 w-4 bg-sky-500 rounded-full border-4 border-white shadow"></span>
                      <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200">
                        <span className="text-xs text-stone-400 font-bold">2026-05-20 14:02</span>
                        <p className="text-sm font-bold text-stone-900 mt-1">活动参加反馈</p>
                        <p className="text-stone-600 text-xs mt-0.5">
                          参与了社区活动<b>《月度茶话会之百合花香唱歌聚》</b>。已刷脸签退，并打包一盒红豆糕带回。
                        </p>
                      </div>
                    </div>

                    {/* Log item 4 */}
                    <div className="relative">
                      <span className="absolute -left-[31px] top-1 h-4 w-4 bg-stone-300 rounded-full border-4 border-white shadow"></span>
                      <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200">
                        <span className="text-xs text-stone-400 font-bold">2026-05-19 16:11</span>
                        <p className="text-sm font-bold text-stone-900 mt-1">社区代办解决认证</p>
                        <p className="text-stone-600 text-xs mt-0.5">
                          邻里互助：大姐姐李秀琴帮助张秀兰代办了 <b>医保卡缴费复查</b>。服务状态：张阿姨已点赞评价优。
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              ) : (
                /* Health smart ring monitoring simulation */
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-rose-50/50 rounded-2xl border border-rose-150 text-center">
                    <Heart className="h-8 w-8 text-rose-500 mx-auto mb-1 animate-pulse" />
                    <span className="text-xs text-rose-800 font-bold">静息心率脉搏</span>
                    <span className="block text-2xl font-black text-rose-900 mt-1">72 bpm</span>
                    <span className="text-[10px] bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full inline-block font-bold mt-1">正常·均匀</span>
                  </div>

                  <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-150 text-center">
                    <Moon className="h-8 w-8 text-indigo-500 mx-auto mb-1" />
                    <span className="text-xs text-indigo-805 font-bold">昨夜深层睡眠</span>
                    <span className="block text-2xl font-black text-indigo-900 mt-1">7.5 小时</span>
                    <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full inline-block font-bold mt-1">深度睡眠 2.1h</span>
                  </div>

                  <div className="p-4 bg-sky-50/50 rounded-2xl border border-sky-150 text-center">
                    <Sun className="h-8 w-8 text-sky-500 mx-auto mb-1" />
                    <span className="text-xs text-sky-805 font-bold">手环步行步数</span>
                    <span className="block text-2xl font-black text-sky-900 mt-1">2,341 步</span>
                    <span className="text-[10px] bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full inline-block font-bold mt-1">今天目标 (3000步)</span>
                  </div>

                  <div className="p-4 bg-stone-100 rounded-2xl border border-stone-200 text-center flex flex-col justify-center">
                    <span className="text-xs text-stone-500 font-bold">高血压日常监测</span>
                    <span className="block text-lg font-black text-stone-800 mt-1">
                      124 / 82 mmHg
                    </span>
                    <p className="text-[10px] text-stone-400 mt-1">2026-05-21 08:15 测量</p>
                  </div>
                </div>
              )}
            </div>

            {/* NEIGHBOR REQUEST AUDIT WALL */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-stone-900 mb-3 block">
                🤝 母亲发出的邻里互助事务单：
              </h3>
              <div className="space-y-3">
                {neighborRequests.length === 0 ? (
                  <p className="text-stone-400 text-sm italic">无活动中的帮扶请求</p>
                ) : (
                  neighborRequests.map(req => (
                    <div key={req.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex justify-between items-center gap-4">
                      <div>
                        <div className="flex gap-2 items-center">
                          <span className={`text-xs font-black px-2 py-0.5 rounded ${
                            req.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                            req.status === 'accepted' ? 'bg-indigo-100 text-indigo-800' : 'bg-green-150 text-green-700'
                          }`}>
                            {req.status === 'pending' ? '寻志愿者中' :
                             req.status === 'accepted' ? '上门认领' : '结单解决'}
                          </span>
                          <span className="text-xs text-stone-500 font-bold">{req.time}</span>
                        </div>
                        <h4 className="font-extrabold text-stone-800 text-base mt-1.5">{req.title}</h4>
                        <p className="text-xs text-stone-500 font-medium mt-1">
                          委托说明：{req.desc}
                        </p>
                      </div>

                      {req.status === 'pending' && (
                        <button 
                          onClick={() => {
                            sfx.playSuccess();
                            alert(`已使用您的身份跟社区和党群服务站再次发起督单催发通知。`);
                          }}
                          className="bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold px-3 py-1.5 rounded-lg text-xs"
                        >
                          催办代买
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* RIGHT: EMERGENCY CONTACTS FOR CHILDREN */}
          <div className="md:col-span-4 space-y-6">
            
            <div className="bg-white rounded-3xl border border-stone-200 p-5 shadow-sm">
              <h3 className="font-extrabold text-stone-900 text-base mb-4 flex items-center gap-1.5">
                <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                独居居家重点监护团队
              </h3>
              
              <div className="space-y-3">
                
                {/* Contact Box 1 */}
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-stone-405 font-bold">对口网格支部书记</p>
                    <p className="font-extrabold text-stone-850 text-sm mt-0.5">
                      王建国（居委会网格副站长）
                    </p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <a 
                      href="tel:13888881234"
                      className="bg-white text-stone-750 font-bold border border-stone-300 py-1.5 px-3 rounded-lg text-xs flex-1 text-center hover:bg-stone-50"
                    >
                      ☎ 138-****-1234
                    </a>
                  </div>
                </div>

                {/* Contact Box 2 */}
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-stone-405 font-bold">对口金牌结对好邻居</p>
                    <p className="font-extrabold text-stone-850 text-sm mt-0.5">
                      李秀琴（5号楼302室）
                    </p>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      平均每日上门1次。如有紧急情况会由其敲门。
                    </p>
                  </div>
                  <div className="mt-3">
                    <a 
                      href="tel:13912345678"
                      className="bg-white text-stone-750 font-bold border border-stone-300 py-1.5 px-3 rounded-lg text-xs w-full block text-center hover:bg-stone-50"
                    >
                      ☎ 139-****-8812
                    </a>
                  </div>
                </div>

                {/* Contact Box 3 */}
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-stone-405 font-bold">本栋安保巡更物业员</p>
                    <p className="font-extrabold text-stone-850 text-sm mt-0.5">
                      小刘巡检哥（24h执勤中）
                    </p>
                  </div>
                  <div className="mt-3">
                    <button 
                      onClick={() => alert('物业中控室呼叫已建立，稍后将反馈刘巡逻上门实物查探。')}
                      className="bg-stone-800 text-white font-bold py-1.5 px-3 rounded-lg text-xs w-full block text-center"
                    >
                      ☎ 呼叫物业一键派单
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* SYSTEM ALERTER CARD */}
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl">
              <p className="font-bold text-orange-900 text-sm flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4 shrink-0 text-orange-600" />
                异常自动离线预警：
              </p>
              <p className="text-stone-700 text-xs mt-1.5 leading-relaxed font-semibold">
                窗帘行动智能检测中。若张阿姨次日上午 10:00 仍未在手机拉开窗帘并签到、且床头生命波雷达未探测到呼吸动作，系统将立即拨打您电话并在社区后台拉响中红警报门磁！
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* GIFT CHICKEN EGG DIALOG */}
      <AnimatePresence>
        {showGiftModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full border-2 border-stone-200 shadow-2xl"
            >
              <h3 className="text-xl font-extrabold text-stone-900 mb-4 flex items-center gap-1.5">
                <span>🎁 给爸妈远程投喂“大土蛋”</span>
              </h3>
              
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 mb-4">
                <p className="text-semibold text-stone-800 text-sm">
                  您的爱心将被转换成 <b>+1枚签到土鸡蛋</b> 充值至她明天起床的日历格子中，并配上您的留言，通过语音播报出来。
                </p>
              </div>

              <div className="space-y-3">
                <label className="text-stone-600 text-xs font-bold block mb-1">给张秀兰阿姨的叮嘱留言：</label>
                <textarea 
                  className="w-full text-sm p-3 border border-stone-300 rounded-xl focus:border-amber-400 focus:outline-none"
                  rows={3}
                  placeholder="妈，降温了多穿衣。我给您投喂了一个爱心鸡蛋，明天早点起拉帘子领鸡蛋，吃得开心点哦！"
                  value={giftMsg}
                  onChange={(e) => setGiftMsg(e.target.value)}
                ></textarea>
              </div>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => setShowGiftModal(false)}
                  className="flex-1 text-stone-500 font-extrabold py-3 border border-stone-300 rounded-xl hover:bg-stone-50 text-sm"
                >
                  取消
                </button>
                <button
                  onClick={handleSendGiftEgg}
                  className="flex-1 bg-amber-600 text-white font-extrabold py-3 rounded-xl hover:bg-amber-700 text-sm"
                >
                  确认投喂 +1🥚
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
