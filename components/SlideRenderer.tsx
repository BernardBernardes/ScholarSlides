import React from 'react';
import { Slide } from '../types';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line
} from 'recharts';
import { 
  Mail, Linkedin, GraduationCap, Play, Share2, 
  CheckCircle2, Zap, BrainCircuit, Activity 
} from 'lucide-react';

interface SlideRendererProps {
  slide: Slide;
  slideIndex: number;
  totalSlides: number;
  mode?: 'edit' | 'present';
}

const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, slideIndex, totalSlides, mode = 'edit' }) => {
  const isPresenting = mode === 'present';
  
  // -- Shared Header/Footer for consistency --
  const renderFooter = () => (
    <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end text-slate-400 text-sm">
      <div className="flex gap-2 items-center">
         <span className="font-semibold text-slate-500">ScholarSlides</span>
      </div>
      <div>{slideIndex + 1} / {totalSlides}</div>
    </div>
  );

  const renderHeader = (customTitle?: string) => (
    <div className="absolute top-0 left-0 right-0 p-8 border-b border-slate-100 flex justify-between items-center">
      <h3 className="text-lg font-bold text-slate-700">{customTitle || "Electrical Engineering Presentation"}</h3>
    </div>
  );

  // --- Slide Types ---

  // 1. Title Slide
  if (slide.type === 'title') {
    return (
      <div className="h-full w-full bg-slate-50 flex flex-col relative overflow-hidden font-sans">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-blue-50 to-transparent opacity-50 pointer-events-none" />
        
        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center px-12 z-10">
          <h1 className="text-6xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
            {slide.title}
          </h1>
          <h2 className="text-2xl text-slate-500 font-light max-w-2xl mb-12">
            {slide.subtitle}
          </h2>
          
          <div className="border-t border-slate-300 pt-8 w-64">
             <p className="font-bold text-slate-800">{slide.metadata?.presenterName}</p>
             <p className="text-sm text-slate-500 mt-1">{slide.metadata?.department}</p>
             <p className="text-xs text-slate-400 mt-4">{slide.metadata?.date}</p>
          </div>
        </div>
        {renderFooter()}
      </div>
    );
  }

  // 2. Agenda Slide
  if (slide.type === 'agenda') {
    return (
      <div className="h-full w-full bg-white flex flex-col relative overflow-hidden font-sans">
        {renderHeader("Agenda")}
        <div className="flex-1 flex flex-col justify-center px-16 z-10 pt-20">
          <div className="w-full max-w-4xl mx-auto">
             <h2 className="text-5xl font-bold text-slate-900 mb-12">{slide.title}</h2>
             <div className="space-y-4">
               {slide.listItems?.map((item, idx) => (
                 <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-xl font-semibold text-slate-800">{item.split(':')[0]}</p>
                      <p className="text-slate-500 mt-1">{item.split(':')[1] || ''}</p>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
        {renderFooter()}
      </div>
    );
  }

  // 3. Divider/Chapter Slide
  if (slide.type === 'divider') {
    return (
      <div className="h-full w-full bg-slate-50 flex flex-col relative overflow-hidden font-sans">
         {/* Decorative shapes */}
         <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[150%] bg-white -skew-x-12 shadow-2xl z-0" />
         
         <div className="flex-1 flex items-center justify-center z-10 px-24">
            <div className="max-w-4xl w-full">
              <div className="flex items-center gap-4 mb-6">
                 <div className="h-1 w-16 bg-blue-600 rounded-full" />
                 <span className="text-blue-600 font-bold tracking-widest uppercase">{slide.title}</span>
              </div>
              <h1 className="text-7xl font-black text-slate-900 mb-6 tracking-tighter">
                {slide.subtitle}
              </h1>
              <p className="text-2xl text-slate-600 font-light max-w-2xl leading-relaxed">
                {slide.body}
              </p>
            </div>
         </div>
         {renderFooter()}
      </div>
    );
  }

  // 4. Content + Image Slide
  if (slide.type === 'content_image') {
    return (
      <div className="h-full w-full bg-white flex flex-col relative overflow-hidden font-sans">
        <div className="h-2 w-full bg-slate-100 mb-8">
           <div className="h-full bg-blue-600 w-2/3" />
        </div>
        
        <div className="flex-1 grid grid-cols-2 gap-12 px-12 pb-12 items-center">
           <div className="flex flex-col justify-center h-full">
              <h2 className="text-3xl font-bold text-slate-900 mb-2 font-serif">{slide.title}</h2>
              <h3 className="text-lg text-slate-500 mb-8 font-medium">{slide.subtitle}</h3>
              
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                {slide.body}
              </p>
              
              <div className="space-y-4">
                 {slide.listItems?.map((item, idx) => (
                   <div key={idx} className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                        <Zap size={16} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{item.split(':')[0]}</p>
                        <p className="text-sm text-slate-500">{item.split(':')[1]}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
           
           <div className="h-full max-h-[500px] w-full bg-slate-100 rounded-xl overflow-hidden shadow-lg border border-slate-200">
             {slide.imageSrc ? (
               <img src={slide.imageSrc} alt="Slide visual" className="w-full h-full object-cover" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
             )}
           </div>
        </div>
        {renderFooter()}
      </div>
    );
  }

  // 5. Chart Slide
  if (slide.type === 'chart') {
    const ChartComponent = slide.chartConfig?.type === 'bar' ? BarChart : 
                          slide.chartConfig?.type === 'line' ? LineChart : AreaChart;
    const DataComponent = slide.chartConfig?.type === 'bar' ? Bar : 
                         slide.chartConfig?.type === 'line' ? Line : Area;

    return (
      <div className="h-full w-full bg-slate-50 flex flex-col relative overflow-hidden font-sans">
        <div className="px-12 pt-12 mb-6">
           <h2 className="text-4xl font-bold text-slate-900">{slide.title}</h2>
        </div>
        
        <div className="flex-1 grid grid-cols-12 gap-8 px-12 pb-12">
           <div className="col-span-4 flex flex-col gap-6">
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">{slide.subtitle}</p>
                <div className="flex items-end gap-2">
                   <span className="text-5xl font-bold text-blue-600">98.2%</span>
                   <span className="text-green-500 font-medium mb-1 flex items-center text-sm">+1.5% <Activity size={14} className="ml-1"/></span>
                </div>
                <p className="text-slate-400 text-xs mt-2">Q4 2023 Performance</p>
             </div>
             
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex-1">
                <h3 className="font-bold text-slate-800 mb-4">Principais Conclusões</h3>
                <div className="space-y-3">
                   <div className="flex gap-3">
                      <div className="mt-1 w-5 h-5 bg-blue-600 rounded flex items-center justify-center flex-shrink-0">
                         <CheckCircle2 size={12} className="text-white"/>
                      </div>
                      <p className="text-sm text-slate-600">{slide.body}</p>
                   </div>
                   <div className="flex gap-3">
                      <div className="mt-1 w-5 h-5 bg-blue-600 rounded flex items-center justify-center flex-shrink-0">
                         <CheckCircle2 size={12} className="text-white"/>
                      </div>
                      <p className="text-sm text-slate-600">Perdas por comutação dominam em baixa carga.</p>
                   </div>
                </div>
             </div>
           </div>
           
           <div className="col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
              <h3 className="font-semibold text-slate-700 mb-6">Visualização de Dados</h3>
              <div className="flex-1 w-full min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ChartComponent data={slide.chartData || []}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={slide.chartConfig?.color || "#2563eb"} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={slide.chartConfig?.color || "#2563eb"} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey={slide.chartConfig?.xAxisKey} stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      cursor={{ stroke: '#94a3b8', strokeWidth: 1, strokeDasharray: '4 4' }}
                    />
                    {/* @ts-ignore - Recharts types can be tricky with dynamic components */}
                    <DataComponent 
                      type="monotone" 
                      dataKey={slide.chartConfig?.dataKey} 
                      stroke={slide.chartConfig?.color || "#2563eb"} 
                      fillOpacity={1} 
                      fill="url(#colorValue)" 
                      strokeWidth={3}
                    />
                  </ChartComponent>
                </ResponsiveContainer>
              </div>
           </div>
        </div>
        {renderFooter()}
      </div>
    );
  }

  // 6. Thank You Slide
  if (slide.type === 'thank_you') {
    return (
      <div className="h-full w-full bg-slate-50 flex flex-col relative overflow-hidden font-sans items-center justify-center">
         <div className="bg-white p-12 rounded-2xl shadow-xl max-w-5xl w-full grid grid-cols-2 gap-12 items-center">
            <div>
               <div className="w-12 h-12 text-blue-600 mb-6">
                 <Zap size={48} strokeWidth={1.5} />
               </div>
               <h1 className="text-6xl font-black text-slate-900 mb-6 tracking-tight">{slide.title}</h1>
               <p className="text-xl text-slate-500 mb-12">{slide.body}</p>
               
               <div className="space-y-6">
                 {slide.metadata?.email && (
                   <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600 flex items-center justify-center transition-colors">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{slide.metadata.email}</p>
                        <p className="text-xs text-slate-400">Email Institucional</p>
                      </div>
                   </div>
                 )}
                 {slide.metadata?.linkedin && (
                   <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600 flex items-center justify-center transition-colors">
                        <Linkedin size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{slide.metadata.linkedin}</p>
                        <p className="text-xs text-slate-400">Perfil Profissional</p>
                      </div>
                   </div>
                 )}
                 {slide.metadata?.lattes && (
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600 flex items-center justify-center transition-colors">
                        <GraduationCap size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{slide.metadata.lattes}</p>
                        <p className="text-xs text-slate-400">Currículo Lattes</p>
                      </div>
                   </div>
                 )}
               </div>
            </div>
            
            <div className="h-full bg-slate-100 rounded-xl overflow-hidden flex items-center justify-center p-8">
               {slide.imageSrc ? (
                 <img src={slide.imageSrc} className="w-48 h-48 object-contain rounded-lg shadow-lg" alt="QR Code" />
               ) : (
                 <div className="w-48 h-48 bg-white rounded-lg shadow-lg flex items-center justify-center text-slate-300">QR Code</div>
               )}
               <div className="absolute mt-64 text-center">
                  <p className="font-bold text-slate-800">Acesse meu portfólio</p>
                  <p className="text-sm text-slate-500">Escaneie para mais informações</p>
               </div>
            </div>
         </div>
      </div>
    );
  }

  return <div>Unknown Slide Type</div>;
};

export default SlideRenderer;
