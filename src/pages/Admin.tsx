import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/src/context/LanguageContext';
import { collection, addDoc, updateDoc, deleteDoc, doc, setDoc } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '@/src/firebase';
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'firebase/auth';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { Plus, Edit2, Trash2, X, Save, LogIn, LogOut, ChevronDown } from 'lucide-react';

const CATEGORIES_EN = [
  'Product Ads', 'Tutorials', 'Motion Graphics', 'Interviews', 
  'Color Grading', 'AI Assisted', 'Short-form', 'Beauty', 
  'Lifestyle', 'Product', 'Editorial', 'Featured'
];

const CATEGORIES_KR = [
  '제품 광고', '튜토리얼', '모션 그래픽', '인터뷰', 
  '컬러 그레이딩', 'AI 어시스트', '숏폼', '뷰티', 
  '라이프스타일', '제품', '에디토리얼', '대표작'
];

const MultiSelect = ({ 
  label, 
  options, 
  selected, 
  onChange, 
  placeholder 
}: { 
  label: string, 
  options: string[], 
  selected: string[], 
  onChange: (selected: string[]) => void,
  placeholder: string
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [customValue, setCustomValue] = useState('');

  const toggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter(i => i !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const addCustom = () => {
    if (customValue.trim() && !selected.includes(customValue.trim())) {
      onChange([...selected, customValue.trim()]);
      setCustomValue('');
    }
  };

  return (
    <div className="space-y-2 relative">
      <label className="text-[10px] uppercase tracking-widest text-text-secondary">{label}</label>
      <div 
        className="min-h-[42px] w-full bg-transparent border-b border-divider py-2 flex flex-wrap gap-2 cursor-pointer group"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selected.length === 0 && <span className="text-text-secondary text-sm">{placeholder}</span>}
        {selected.map(item => (
          <span 
            key={item} 
            className="bg-bg-secondary text-text-primary px-2 py-1 rounded text-[11px] flex items-center space-x-1 border border-divider"
            onClick={(e) => { e.stopPropagation(); toggleOption(item); }}
          >
            <span>{item}</span>
            <X size={10} className="hover:text-red-500" />
          </span>
        ))}
        <div className="ml-auto self-center opacity-40 group-hover:opacity-100 transition-opacity">
          <ChevronDown size={14} />
        </div>
      </div>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-[105]" onClick={() => setIsOpen(false)} />
          <div className="absolute z-[110] top-full left-0 w-full bg-bg-warm border border-divider rounded-xl shadow-2xl mt-2 p-5 max-h-72 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-2 mb-4">
              {options.map(opt => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleOption(opt)}
                  className={`text-left px-3 py-2 rounded-lg text-[11px] transition-all ${selected.includes(opt) ? 'bg-text-primary text-white' : 'hover:bg-bg-secondary border border-transparent hover:border-divider'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div className="flex items-center space-x-2 pt-4 border-t border-divider">
              <input 
                value={customValue}
                onChange={(e) => setCustomValue(e.target.value)}
                placeholder="직접 입력..."
                className="flex-grow bg-transparent border-b border-divider text-xs py-1 outline-none focus:border-text-primary"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustom();
                  }
                }}
              />
              <button 
                type="button"
                onClick={(e) => { e.stopPropagation(); addCustom(); }}
                className="text-[10px] uppercase tracking-widest bg-text-primary text-white px-3 py-1.5 rounded-full"
              >
                추가
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default function Admin() {
  const { t, language } = useLanguage();
  const { works, visualNotes, services, settings } = usePortfolio();
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'works' | 'notes' | 'services' | 'settings'>('works');
  const [editingItem, setEditingItem] = useState<any>(null);

  React.useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (user && user.email === 'jina55019@gmail.com') {
        // If already signed in as admin, bypass password
        setIsAuthenticated(true);
      }
    });
    return () => unsub();
  }, []);

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      if (result.user.email === 'jina55019@gmail.com') {
        setIsAuthenticated(true);
      } else {
        alert('Access denied: You are not an administrator.');
        await signOut(auth);
      }
    } catch (err) {
      console.error(err);
      alert('Login failed');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setIsAuthenticated(false);
    setUser(null);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1111') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    
    if (!user) {
      alert('Firestore에 저장하려면 Google 계정으로 로그인해야 합니다. (비밀번호 로그인은 읽기 전용입니다)');
      return;
    }

    setIsSaving(true);
    setSaveSuccess(false);
    
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const logoFile = (form.elements.namedItem('logoImageFile') as HTMLInputElement)?.files?.[0];

    const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });

    let logoUrl = (formData.get('logoUrl') as string) || '';

    // Check file sizes (Firestore limit is 1MB per document)
    const MAX_SIZE = 800 * 1024; // ~800KB to be safe with base64 overhead

    if (logoFile) {
      if (logoFile.size > MAX_SIZE) {
        alert('로고 이미지가 너무 큽니다. 800KB 이하의 이미지를 사용해주세요.');
        setIsSaving(false);
        return;
      }
      try {
        logoUrl = await toBase64(logoFile);
      } catch (err) {
        console.error("Failed to convert logo image to base64", err);
      }
    }
    
    try {
      const settingsData = {
        logoUrl: logoUrl,
        behance: (formData.get('behance') as string) || '',
        vimeo: (formData.get('vimeo') as string) || '',
        instagram: (formData.get('instagram') as string) || '',
        linkedin: (formData.get('linkedin') as string) || '',
        phone: (formData.get('phone') as string) || '',
        homeHeroUrl: (formData.get('homeHeroUrl') as string) || '',
        aboutHeroUrl: (formData.get('aboutHeroUrl') as string) || ''
      };

      console.log('Saving settings:', settingsData);

      await setDoc(doc(db, 'settings', 'profile'), settingsData, { merge: true });
      
      // Clear file inputs
      const logoInput = form.elements.namedItem('logoImageFile') as HTMLInputElement;
      if (logoInput) logoInput.value = '';
      
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Error in handleSaveSettings:', err);
      try {
        handleFirestoreError(err, OperationType.WRITE, 'settings/profile');
      } catch (firestoreErr: any) {
        try {
          const errData = JSON.parse(firestoreErr.message);
          alert(`설정 저장 실패: ${errData.error}\n(권한 문제일 경우 Google 로그인을 다시 확인해주세요)`);
        } catch (parseErr) {
          alert(`설정 저장 실패: ${firestoreErr.message}`);
        }
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Firestore에 저장하려면 Google 계정으로 로그인해야 합니다.');
      return;
    }

    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());
    
    const file = (e.target as HTMLFormElement).elements.namedItem('imageFile') as HTMLInputElement;
    const imageFile = file?.files?.[0];

    const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });

    let imageUrl = data.image as string;
    const MAX_SIZE = 800 * 1024;

    if (imageFile) {
      if (imageFile.size > MAX_SIZE) {
        alert('이미지 파일이 너무 큽니다. 800KB 이하의 이미지를 사용해주세요.');
        return;
      }
      try {
        imageUrl = await toBase64(imageFile);
      } catch (err) {
        console.error("Failed to convert image to base64", err);
      }
    }
    
    let finalData: any = {
      ...data,
      featured: formData.get('featured') === 'on',
      sortOrder: parseInt(data.sortOrder as string) || 0,
    };

    // Handle image field mapping based on entity type
    if (activeTab === 'works') {
      if (imageUrl) finalData.thumbnail = imageUrl;
    } else {
      if (imageUrl) finalData.image = imageUrl;
    }

    if (activeTab === 'works') {
      finalData = {
        ...finalData,
        category_en: (data.category_en as string || '').split(',').map(s => s.trim()).filter(Boolean),
        category_kr: (data.category_kr as string || '').split(',').map(s => s.trim()).filter(Boolean),
        tags_en: (data.tags_en as string || '').split(',').map(s => s.trim()).filter(Boolean),
        tags_kr: (data.tags_kr as string || '').split(',').map(s => s.trim()).filter(Boolean),
        deliverables_en: (data.deliverables_en as string || '').split(',').map(s => s.trim()).filter(Boolean),
        deliverables_kr: (data.deliverables_kr as string || '').split(',').map(s => s.trim()).filter(Boolean),
        gallery: (data.gallery as string || '').split('\n').map(s => s.trim()).filter(Boolean),
      };
      // Remove the 'image' field if it was added by default spread
      delete finalData.image;
    }

    try {
      if (editingItem?.id) {
        await updateDoc(doc(db, activeTab, editingItem.id), finalData);
      } else {
        await addDoc(collection(db, activeTab), finalData);
      }
      setEditingItem(null);
      alert('저장되었습니다');
    } catch (err) {
      console.error('Error in handleSave:', err);
      try {
        handleFirestoreError(err, editingItem?.id ? OperationType.UPDATE : OperationType.CREATE, activeTab);
      } catch (firestoreErr: any) {
        try {
          const errData = JSON.parse(firestoreErr.message);
          alert(`저장 실패: ${errData.error}`);
        } catch (parseErr) {
          alert(`저장 실패: ${firestoreErr.message}`);
        }
      }
    }
  };

  const handleDelete = async (id: string, type: 'works' | 'visualNotes' | 'services') => {
    if (!user) {
      alert('삭제하려면 Google 계정으로 로그인해야 합니다.');
      return;
    }
    if (confirm('정말로 삭제하시겠습니까?')) {
      try {
        await deleteDoc(doc(db, type, id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `${type}/${id}`);
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="pt-40 pb-32 px-6 flex items-center justify-center min-h-screen">
        <div className="max-w-sm w-full space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-light">관리자 접속</h1>
            <p className="text-xs text-text-secondary uppercase tracking-widest">포트폴리오 관리를 위해 로그인하세요</p>
          </div>
          
          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center space-x-3 bg-white border border-divider text-text-primary py-4 rounded-full text-sm tracking-widest uppercase hover:bg-bg-secondary transition-colors"
          >
            <LogIn size={18} />
            <span>Google로 로그인</span>
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-divider"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest"><span className="bg-bg-warm px-4 text-text-secondary">또는 비밀번호 사용</span></div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password" 
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-divider py-3 outline-none focus:border-text-primary transition-colors"
            />
            <button type="submit" className="w-full bg-text-primary text-white py-4 rounded-full text-sm tracking-widest uppercase">
              로그인
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-40 pb-32 px-6">
      <div className="container mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-light">포트폴리오 관리</h1>
            {user && (
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-[10px] uppercase tracking-widest text-text-secondary">로그인 계정: {user.email}</span>
                <button onClick={handleLogout} className="text-[10px] uppercase tracking-widest text-red-500 hover:underline flex items-center space-x-1">
                  <LogOut size={10} /> <span>로그아웃</span>
                </button>
              </div>
            )}
          </div>
          <div className="flex space-x-4">
            <button 
              onClick={() => setActiveTab('works')}
              className={`text-xs uppercase tracking-widest pb-2 border-b-2 transition-all ${activeTab === 'works' ? 'border-text-primary' : 'border-transparent text-text-secondary'}`}
            >
              작업물 (Works)
            </button>
            <button 
              onClick={() => setActiveTab('notes')}
              className={`text-xs uppercase tracking-widest pb-2 border-b-2 transition-all ${activeTab === 'notes' ? 'border-text-primary' : 'border-transparent text-text-secondary'}`}
            >
              비주얼 노트 (Visual Notes)
            </button>
            <button 
              onClick={() => setActiveTab('services')}
              className={`text-xs uppercase tracking-widest pb-2 border-b-2 transition-all ${activeTab === 'services' ? 'border-text-primary' : 'border-transparent text-text-secondary'}`}
            >
              서비스 (Services)
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`text-xs uppercase tracking-widest pb-2 border-b-2 transition-all ${activeTab === 'settings' ? 'border-text-primary' : 'border-transparent text-text-secondary'}`}
            >
              설정 (Settings)
            </button>
          </div>
        </div>

        {activeTab === 'settings' ? (
          <div className="max-w-xl bg-card border border-divider p-8 rounded-xl">
            <h2 className="text-xl font-light mb-6">일반 설정</h2>
            <form onSubmit={handleSaveSettings} className="space-y-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-text-secondary">로고 이미지 (헤더/푸터)</label>
                  <div className="flex items-center space-x-4">
                    {settings?.profile?.logoUrl && (
                      <img src={settings.profile.logoUrl} alt="Logo" className="h-8 object-contain border border-divider p-1" referrerPolicy="no-referrer" />
                    )}
                    <input type="file" name="logoImageFile" accept="image/*" className="text-xs" />
                  </div>
                  <input 
                    name="logoUrl" 
                    defaultValue={settings?.profile?.logoUrl} 
                    placeholder="또는 URL 입력"
                    className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary text-sm" 
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">Behance URL</label>
                    <input name="behance" defaultValue={settings?.profile?.behance} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">Vimeo URL</label>
                    <input name="vimeo" defaultValue={settings?.profile?.vimeo} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary text-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">Instagram URL</label>
                    <input name="instagram" defaultValue={settings?.profile?.instagram} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">LinkedIn URL</label>
                    <input name="linkedin" defaultValue={settings?.profile?.linkedin} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary text-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-text-secondary">전화번호 (Phone Number)</label>
                  <input name="phone" defaultValue={settings?.profile?.phone || '+82 10 7758 7502'} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary text-sm" />
                </div>

                <div className="space-y-6 pt-6 border-t border-divider">
                  <h3 className="text-sm font-medium">페이지 히어로 비주얼 (Hero Visuals)</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-text-secondary">홈 히어로 비디오/이미지 URL (Vimeo 가능)</label>
                      <input 
                        name="homeHeroUrl" 
                        defaultValue={settings?.profile?.homeHeroUrl} 
                        placeholder="Vimeo URL 또는 비디오(.mp4), 이미지 URL"
                        className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary text-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-text-secondary">소개(About) 히어로 비디오/이미지 URL (Vimeo 가능)</label>
                      <input 
                        name="aboutHeroUrl" 
                        defaultValue={settings?.profile?.aboutHeroUrl} 
                        placeholder="Vimeo URL 또는 비디오(.mp4), 이미지 URL"
                        className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary text-sm" 
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button 
                  type="submit" 
                  disabled={isSaving}
                  className={`bg-text-primary text-white px-8 py-3 rounded-full text-xs uppercase tracking-widest transition-all ${isSaving ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'}`}
                >
                  {isSaving ? '저장 중...' : '설정 저장'}
                </button>

                {saveSuccess && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xs text-green-600 font-medium uppercase tracking-widest"
                  >
                    저장되었습니다
                  </motion.span>
                )}
              </div>

              {!user && (
                <p className="text-[10px] text-red-500 uppercase tracking-widest mt-4">
                  * 현재 비밀번호로 로그인 중입니다. 설정을 저장하려면 상단의 Google 로그인이 필요합니다.
                </p>
              )}
            </form>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <button 
                onClick={() => setEditingItem({})}
                className="flex items-center space-x-2 bg-text-primary text-white px-6 py-3 rounded-full text-xs uppercase tracking-widest"
              >
                <Plus size={16} /> <span>새 {activeTab === 'works' ? '작업물' : activeTab === 'notes' ? '노트' : '서비스'} 추가</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(activeTab === 'works' ? works : activeTab === 'notes' ? visualNotes : services).map((item: any) => (
                <div key={item.id} className="bg-card border border-divider p-6 rounded-xl flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{item.title_kr || item.title_en}</h3>
                    <p className="text-xs text-text-secondary mt-1 uppercase tracking-widest">{item.category_en || 'Item'}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => setEditingItem(item)} className="p-2 hover:bg-bg-secondary rounded-full transition-colors"><Edit2 size={14} /></button>
                    <button onClick={() => handleDelete(item.id, activeTab)} className="p-2 hover:bg-bg-secondary rounded-full transition-colors text-red-500"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Modal Editor */}
        {editingItem && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-bg-warm w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl p-8 md:p-12 relative"
            >
              <button onClick={() => setEditingItem(null)} className="absolute top-6 right-6 p-2"><X size={24} /></button>
              <h2 className="text-2xl font-light mb-8">{editingItem.id ? '수정' : '추가'} {activeTab === 'works' ? '작업물' : activeTab === 'notes' ? '노트' : '서비스'}</h2>
              
              <form onSubmit={handleSave} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">제목 (EN)</label>
                    <input name="title_en" defaultValue={editingItem.title_en} required className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">제목 (KR)</label>
                    <input name="title_kr" defaultValue={editingItem.title_kr} required className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                  </div>
                </div>

                {activeTab === 'works' ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">슬러그 (Slug)</label>
                        <input name="slug" defaultValue={editingItem.slug} required className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">연도 (Year)</label>
                        <input name="year" defaultValue={editingItem.year} required className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <MultiSelect 
                          label="카테고리 (EN)"
                          options={CATEGORIES_EN}
                          selected={Array.isArray(editingItem.category_en) ? editingItem.category_en : (editingItem.category_en ? [editingItem.category_en] : [])}
                          onChange={(selected) => setEditingItem({ ...editingItem, category_en: selected })}
                          placeholder="Select categories..."
                        />
                        <input type="hidden" name="category_en" value={(Array.isArray(editingItem.category_en) ? editingItem.category_en : (editingItem.category_en ? [editingItem.category_en] : [])).join(',')} />
                      </div>
                      <div className="space-y-2">
                        <MultiSelect 
                          label="카테고리 (KR)"
                          options={CATEGORIES_KR}
                          selected={Array.isArray(editingItem.category_kr) ? editingItem.category_kr : (editingItem.category_kr ? [editingItem.category_kr] : [])}
                          onChange={(selected) => setEditingItem({ ...editingItem, category_kr: selected })}
                          placeholder="카테고리 선택..."
                        />
                        <input type="hidden" name="category_kr" value={(Array.isArray(editingItem.category_kr) ? editingItem.category_kr : (editingItem.category_kr ? [editingItem.category_kr] : [])).join(',')} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">썸네일 이미지</label>
                        <div className="flex items-center space-x-4">
                          {editingItem.thumbnail && <img src={editingItem.thumbnail} className="w-12 h-12 object-cover rounded" />}
                          <input type="file" name="imageFile" accept="image/*" className="text-xs" />
                        </div>
                        <input name="thumbnail" defaultValue={editingItem.thumbnail} placeholder="또는 URL 입력" className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">비디오 미리보기 URL</label>
                        <input name="videoPreview" defaultValue={editingItem.videoPreview} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">짧은 설명 (EN)</label>
                        <textarea name="shortDesc_en" defaultValue={editingItem.shortDesc_en} className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-20" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">짧은 설명 (KR)</label>
                        <textarea name="shortDesc_kr" defaultValue={editingItem.shortDesc_kr} className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-20" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">개요 (Overview EN)</label>
                        <textarea name="overview_en" defaultValue={editingItem.overview_en} className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-24" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">개요 (Overview KR)</label>
                        <textarea name="overview_kr" defaultValue={editingItem.overview_kr} className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-24" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">결과물 (EN, 쉼표로 구분)</label>
                        <input name="deliverables_en" defaultValue={editingItem.deliverables_en?.join(', ')} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">결과물 (KR, 쉼표로 구분)</label>
                        <input name="deliverables_kr" defaultValue={editingItem.deliverables_kr?.join(', ')} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">역할 (EN)</label>
                        <input name="role_en" defaultValue={editingItem.role_en} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">역할 (KR)</label>
                        <input name="role_kr" defaultValue={editingItem.role_kr} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">비주얼 방향 (EN)</label>
                        <textarea name="visualDirection_en" defaultValue={editingItem.visualDirection_en} className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-24" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">비주얼 방향 (KR)</label>
                        <textarea name="visualDirection_kr" defaultValue={editingItem.visualDirection_kr} className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-24" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">모션 하이라이트 (EN)</label>
                        <textarea name="motionHighlights_en" defaultValue={editingItem.motionHighlights_en} className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-24" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">모션 하이라이트 (KR)</label>
                        <textarea name="motionHighlights_kr" defaultValue={editingItem.motionHighlights_kr} className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-24" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">태그 (EN, 쉼표로 구분)</label>
                        <input name="tags_en" defaultValue={editingItem.tags_en?.join(', ')} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">태그 (KR, 쉼표로 구분)</label>
                        <input name="tags_kr" defaultValue={editingItem.tags_kr?.join(', ')} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">Behance URL</label>
                        <input name="behanceUrl" defaultValue={editingItem.behanceUrl} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">Vimeo URL</label>
                        <input name="vimeoUrl" defaultValue={editingItem.vimeoUrl} className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-text-secondary">갤러리 이미지 (Gallery URLs, 한 줄에 하나씩)</label>
                      <textarea 
                        name="gallery" 
                        defaultValue={editingItem.gallery?.join('\n')} 
                        placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                        className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-32" 
                      />
                    </div>
                  </>
                ) : activeTab === 'services' ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">설명 (EN)</label>
                        <textarea name="desc_en" defaultValue={editingItem.desc_en} required className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-24" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-text-secondary">설명 (KR)</label>
                        <textarea name="desc_kr" defaultValue={editingItem.desc_kr} required className="w-full bg-transparent border border-divider p-3 rounded-lg outline-none focus:border-text-primary h-24" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-text-secondary">서비스 이미지</label>
                      <div className="flex items-center space-x-4">
                        {editingItem.image && <img src={editingItem.image} className="w-12 h-12 object-cover rounded" />}
                        <input type="file" name="imageFile" accept="image/*" className="text-xs" />
                      </div>
                      <input name="image" defaultValue={editingItem.image} placeholder="또는 URL 입력" className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                    </div>
                  </>
                ) : (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-text-secondary">이미지</label>
                      <div className="flex items-center space-x-4">
                        {editingItem.image && <img src={editingItem.image} className="w-12 h-12 object-cover rounded" />}
                        <input type="file" name="imageFile" accept="image/*" className="text-xs" />
                      </div>
                      <input name="image" defaultValue={editingItem.image} required placeholder="또는 URL 입력" className="w-full bg-transparent border-b border-divider py-2 outline-none focus:border-text-primary" />
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" name="featured" defaultChecked={editingItem.featured} className="rounded border-divider" />
                    <span className="text-xs uppercase tracking-widest">추천 (Featured)</span>
                  </label>
                  <div className="flex-grow">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary block">정렬 순서 (Sort Order)</label>
                    <input type="number" name="sortOrder" defaultValue={editingItem.sortOrder || 0} className="w-20 bg-transparent border-b border-divider py-1 outline-none" />
                  </div>
                </div>

                <button type="submit" className="w-full bg-text-primary text-white py-4 rounded-full text-sm tracking-widest uppercase flex items-center justify-center space-x-2">
                  <Save size={18} /> <span>저장하기</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </main>
  );
}
