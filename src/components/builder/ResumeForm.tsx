'use client';
import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function ResumeForm({ data, onChange }: { data: any, onChange: (d: any) => void }) {
  
  const handleBasics = (field: string, val: string) => {
    onChange({ ...data, basics: { ...data.basics, [field]: val } });
  };

  const handleSettings = (field: string, val: string) => {
    onChange({ ...data, settings: { ...data.settings, [field]: val } });
  };

  // Skills are stored as a string[] but edited as a comma-separated string.
  const handleSkills = (val: string) => {
    const skills = val
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    onChange({ ...data, skills });
  };

  const addExperience = () => {
    const newExp = [...(data.experience || []), { company: '', position: '', date: '', description: '' }];
    onChange({ ...data, experience: newExp });
  };

  const updateExperience = (index: number, field: string, val: string) => {
    const newExp = [...data.experience];
    newExp[index][field] = val;
    onChange({ ...data, experience: newExp });
  };
  
  const removeExperience = (index: number) => {
     const newExp = data.experience.filter((_:any, i:number) => i !== index);
     onChange({ ...data, experience: newExp });
  };

  const addEducation = () => {
    const newEdu = [...(data.education || []), { school: '', degree: '', date: '', gpa: '' }];
    onChange({ ...data, education: newEdu });
  };

  const updateEducation = (index: number, field: string, val: string) => {
    const newEdu = [...data.education];
    newEdu[index][field] = val;
    onChange({ ...data, education: newEdu });
  };
  
  const removeEducation = (index: number) => {
     const newEdu = data.education.filter((_:any, i:number) => i !== index);
     onChange({ ...data, education: newEdu });
  };

  const colors = ['#000000', '#f87171', '#ef4444', '#fb923c', '#f97316', '#fbbf24', '#f59e0b', '#22c55e', '#15803d', '#38bdf8', '#0ea5e9', '#818cf8', '#6366f1'];

  return (
    <div className="flex flex-col gap-8 w-full max-w-2xl p-[var(--resume-padding)]">
      
      {/* 1. Basics Section */}
      <section className="flex flex-col gap-3 rounded-md bg-white p-6 pt-4 shadow transition-opacity duration-200">
        <div className="grid grid-cols-6 gap-3">
          <label className="text-base font-medium text-gray-700 col-span-full">
            Name
            <input type="text" placeholder="Alex Morgan" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:ring-1 focus:ring-blue-500 focus:border-blue-500" value={data.basics?.name || ''} onChange={(e)=>handleBasics('name', e.target.value)} />
          </label>
          <label className="text-base font-medium text-gray-700 col-span-full">
            Objective
            <textarea placeholder="Results-driven engineer with 8+ years of experience building scalable systems and leading teams." className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base resize-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 min-h-[80px]" value={data.basics?.objective || ''} onChange={(e)=>handleBasics('objective', e.target.value)} />
          </label>
          <label className="text-base font-medium text-gray-700 col-span-4">
            Email
            <input type="text" placeholder="alex.morgan@example.com" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:ring-1 focus:ring-blue-500 focus:border-blue-500" value={data.basics?.email || ''} onChange={(e)=>handleBasics('email', e.target.value)} />
          </label>
          <label className="text-base font-medium text-gray-700 col-span-2">
            Phone
            <input type="text" placeholder="(415) 555-0182" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:ring-1 focus:ring-blue-500 focus:border-blue-500" value={data.basics?.phone || ''} onChange={(e)=>handleBasics('phone', e.target.value)} />
          </label>
          <label className="text-base font-medium text-gray-700 col-span-4">
            Website
            <input type="text" placeholder="linkedin.com/in/alexmorgan" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:ring-1 focus:ring-blue-500 focus:border-blue-500" value={data.basics?.website || ''} onChange={(e)=>handleBasics('website', e.target.value)} />
          </label>
          <label className="text-base font-medium text-gray-700 col-span-2">
            Location
            <input type="text" placeholder="San Francisco, CA" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:ring-1 focus:ring-blue-500 focus:border-blue-500" value={data.basics?.location || ''} onChange={(e)=>handleBasics('location', e.target.value)} />
          </label>
        </div>
      </section>

      {/* 2. Work Experience Section */}
      <section className="flex flex-col gap-3 rounded-md bg-white p-6 pt-4 shadow transition-opacity duration-200 pb-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex grow items-center gap-2">
            <span className="block w-full border-b border-transparent text-lg font-semibold tracking-wide text-gray-900 outline-none bg-transparent">WORK EXPERIENCE</span>
          </div>
        </div>
        
        {data.experience?.map((exp: any, index: number) => (
           <div key={index} className="relative grid grid-cols-6 gap-3 mt-4 border-l-2 border-gray-200 pl-4 py-2">
             <label className="text-base font-medium text-gray-700 col-span-full">Company<input type="text" placeholder="Northwind Cloud" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:border-blue-500" value={exp.company || ''} onChange={e => updateExperience(index, 'company', e.target.value)}/></label>
             <label className="text-base font-medium text-gray-700 col-span-4">Job Title<input type="text" placeholder="Senior Software Engineer" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:border-blue-500" value={exp.position || ''} onChange={e => updateExperience(index, 'position', e.target.value)}/></label>
             <label className="text-base font-medium text-gray-700 col-span-2">Date<input type="text" placeholder="Mar 2021 - Present" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:border-blue-500" value={exp.date || ''} onChange={e => updateExperience(index, 'date', e.target.value)}/></label>
             <label className="text-base font-medium text-gray-700 col-span-full">Description
               <textarea placeholder="- Architected a platform serving 1.5M+ users with 99.95% uptime." className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:border-blue-500 min-h-[100px]" value={exp.description || ''} onChange={e => updateExperience(index, 'description', e.target.value)} />
             </label>
             <button onClick={() => removeExperience(index)} className="absolute -left-[9px] top-4 bg-white text-gray-400 hover:text-red-500"><Trash2 size={16}/></button>
           </div>
        ))}
        
        <div className="mt-4 flex justify-end">
          <button type="button" onClick={addExperience} className="flex items-center rounded-md bg-white py-2 pl-3 pr-4 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"><Plus size={18} className="mr-1 text-gray-400"/>Add Job</button>
        </div>
      </section>

      {/* 3. Education Section */}
      <section className="flex flex-col gap-3 rounded-md bg-white p-6 pt-4 shadow transition-opacity duration-200 pb-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex grow items-center gap-2">
            <span className="block w-full border-b border-transparent text-lg font-semibold tracking-wide text-gray-900 outline-none bg-transparent">EDUCATION</span>
          </div>
        </div>
        
        {data.education?.map((edu: any, index: number) => (
           <div key={index} className="relative grid grid-cols-6 gap-3 mt-4 border-l-2 border-gray-200 pl-4 py-2">
             <label className="text-base font-medium text-gray-700 col-span-4">School<input type="text" placeholder="Cornell University" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:border-blue-500" value={edu.school || ''} onChange={e => updateEducation(index, 'school', e.target.value)}/></label>
             <label className="text-base font-medium text-gray-700 col-span-2">Date<input type="text" placeholder="May 2018" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:border-blue-500" value={edu.date || ''} onChange={e => updateEducation(index, 'date', e.target.value)}/></label>
             <label className="text-base font-medium text-gray-700 col-span-4">Degree & Major<input type="text" placeholder="Bachelor of Science in Computer Engineering" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:border-blue-500" value={edu.degree || ''} onChange={e => updateEducation(index, 'degree', e.target.value)}/></label>
             <label className="text-base font-medium text-gray-700 col-span-2">GPA<input type="text" placeholder="3.81" className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:border-blue-500" value={edu.gpa || ''} onChange={e => updateEducation(index, 'gpa', e.target.value)}/></label>
             <button onClick={() => removeEducation(index)} className="absolute -left-[9px] top-4 bg-white text-gray-400 hover:text-red-500"><Trash2 size={16}/></button>
           </div>
        ))}
        
        <div className="mt-4 flex justify-end">
          <button type="button" onClick={addEducation} className="flex items-center rounded-md bg-white py-2 pl-3 pr-4 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"><Plus size={18} className="mr-1 text-gray-400"/>Add School</button>
        </div>
      </section>

      {/* 4. Skills Section */}
      <section className="flex flex-col gap-3 rounded-md bg-white p-6 pt-4 shadow transition-opacity duration-200">
        <div className="flex items-center justify-between gap-4">
          <div className="flex grow items-center gap-2">
            <span className="block w-full border-b border-transparent text-lg font-semibold tracking-wide text-gray-900 outline-none bg-transparent">SKILLS</span>
          </div>
        </div>
        <label className="text-base font-medium text-gray-700">
          Skills (comma-separated)
          <textarea
            placeholder="TypeScript, React, Node.js, AWS, Docker"
            className="mt-1 px-3 py-2 block w-full rounded-md border border-gray-300 text-gray-900 shadow-sm outline-none font-normal text-base focus:border-blue-500 min-h-[80px]"
            value={Array.isArray(data.skills) ? data.skills.join(', ') : ''}
            onChange={(e) => handleSkills(e.target.value)}
          />
        </label>
      </section>

      {/* 5. Settings Section */}
      <section className="flex flex-col gap-3 rounded-md bg-white p-6 pt-4 shadow transition-opacity duration-200">
         <div className="flex items-center gap-2 mb-4">
            <h2 className="text-lg font-semibold tracking-wide text-gray-900">Resume Setting</h2>
         </div>
         <div>
            <label className="flex gap-2 text-base font-medium text-gray-700">
               <span className="w-28">Theme Color</span>
               {/* Default text color fallback #000000 */}
               <input type="text" className="w-[5rem] border-b border-gray-300 text-center font-semibold leading-3 outline-none" style={{color: data.settings?.color || '#000000'}} value={data.settings?.color || '#000000'} readOnly/>
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
               {colors.map(c => (
                  <div key={c} onClick={() => handleSettings('color', c)} className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-sm text-white" style={{backgroundColor: c}}>
                     {data.settings?.color === c && '✓'}
                  </div>
               ))}
            </div>
         </div>
      </section>
      
      <div className="mt-4 pb-20">
         <div className="flex items-center justify-center bg-white border border-dashed border-gray-300 text-gray-400 text-sm rounded-md w-full h-[150px]">
            <div className="text-center">
               <p className="font-semibold text-gray-500">Ad Space</p>
               <p className="text-xs">(AdSense / Affiliate)</p>
            </div>
         </div>
      </div>
      
    </div>
  );
}