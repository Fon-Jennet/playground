import { PROJECTS_DATA } from "@/lib/dashboard-data";

export default function ProjectsPage(){
  return null;
}
// export default function ProjectsPage() {
//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
//           Projects
//         </h1>
//         <p className="mt-1 text-sm text-slate-500">
//           Active deliverables, owners, and budget progress
//         </p>
//       </div>

//       <div className="overflow-x-auto rounded-2xl bg-[#f3f5f8] p-4">
//         <table className="w-full text-left text-sm">
//           <thead>
//             <tr className="border-b border-slate-200 text-xs text-slate-500">
//               <th className="pb-3 font-semibold">Project</th>
//               <th className="pb-3 font-semibold">Owner</th>
//               <th className="pb-3 font-semibold">Status</th>
//               <th className="pb-3 font-semibold">Budget</th>
//               <th className="pb-3 font-semibold">Progress</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-200/70">
//             {PROJECTS_DATA.map((project) => (
//               <tr key={project.id} className="text-slate-800">
//                 <td className="py-3.5 font-semibold">{project.name}</td>
//                 <td className="py-3.5 text-slate-600">{project.owner}</td>
//                 <td className="py-3.5">
//                   <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#2563eb] ring-1 ring-slate-200">
//                     {project.status}
//                   </span>
//                 </td>
//                 <td className="py-3.5 font-medium">{project.budget}</td>
//                 <td className="py-3.5">{project.progress}%</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
