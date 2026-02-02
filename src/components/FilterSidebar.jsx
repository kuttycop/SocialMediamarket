import { ChevronDown, Filter, X } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom';

const FilterSidebar = ({filters, setFilters, showFilterPhone,setShowFilterPhone}) => {

  const currency=import.meta.env.VITE_CURRENCY_SYMBOL || '$';

    const navigate=useNavigate();
    const[searchParams,setSearchParams]=useSearchParams();
    const[Search,setSearch]=useState(searchParams.get('search') || '');
    
    const onChangeSearch=(e)=>{
        if(e.target.value){
        setSearchParams({search:e.target.value});
        setSearch(e.target.value);
    }else{
        navigate('/marketplace');
        setSearch('')
    }
}
    const [expandedSections,setExpandedSections]=useState({
        platform:true,
        price:true,
        followers:true,
        niche:true,
        status:true, 
    });
    const toggleSection=(section)=>{
      setExpandedSections((prev)=>({...prev,[section]:!prev[section]}))
    }

    const platforms=[
      {value:'youtube',label:'YouTube'},
      {value:'instagram',label:'Instagram'},
      {value:'tiktok',label:'TikTok'},
      {value:'twitch',label:'Twitch'},
      {value:'twitter',label:'Twitter'},
      {value:'facebook',label:'Facebook'},
      {value:'linkedin',label:'LinkedIn'},
      {value:'discord',label:'Discord'},
    ]

    const onFilterChange=(newFilters)=>{
      setFilters({...filters,...newFilters});
    }

    const niches=[
      {value:'lifestyle',label:'Lifestyle'},
      {value:'fitness',label:'Fitness'},
      {value:'food',label:'Food'},
      {value:'travel',label:'Travel'},
      {value:'tech',label:'Technology'},
      {value:'gaming',label:'Gaming'},
      {value:'fashion',label:'Fashion'},
      {value:'beauty',label:'Beauty'},
      {value:'business',label:'Business'},
      {value:'education',label:'Education'},
      {value:'entertainment',label:'Entertainment'},
      {value:'music',label:'Music'},
      {value:'art',label:'Art'},
      {value:'sports',label:'Sports'},
      {value:'health',label:'Health'},
      {value:'finance',label:'Finance'},
    ]


    const onClearFilters=()=>{
      if(Search){
        navigate('/marketplace');
      }
      setFilters({
        platform: null,
        maxPrice: 1000000,
        minFollowers: 0,
        niche: null,
        status: null,
        verified: false,
        monetized: false,
      });
    }


  return (
    <div className={`max-sm:inset-0 z-100 max-sm:h-screen max-sm:overflow-scroll
     bg-white rounded-lg shadow-sm border border-gray-200 h-fit sticky top-24 md:min-w-[300px] ${showFilterPhone ? 'max-sm:fixed' : 'max-sm:hidden'}`}>
      <div className='p-4 border-b border-gray-200'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center space-x-2 text-gray-700'>
                  <Filter className='size-4' />
                  <h3 className=' font-semibold' >Filter</h3>
              </div>
              <div className='flex items-center gap-2'>

                  <X onClick={onClearFilters}   className='size-6 text-gray-500 hover:text-gray-700 p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer' />
                  
                  <button onClick={()=>{setShowFilterPhone(false)}} className='sm:hidden text-sm border text-gray-700 px-3 py-1 rounded '>Apply</button>
              </div>
            </div>
          </div>
      
        <div className=' p-4 space-y-6 sm:max-h-[calc(100vh-200px)] overflow-y-scroll no-scrollbar'>
          {/* Search Bar */}
        
          <div className='flex items-center justify-between'>
            <input type="text" placeholder='Search by username, platform, niche, etc...' className='w-full text-sm px-3 py-2 border border-gray-300 rounded outline-indigo-500' value={Search} onChange={onChangeSearch} />
          </div>
        

        {/* Platform Filter */}
        <div>
        <button onClick={()=>toggleSection('platform')} className='flex justify-between items-center w-full mb-3'>
          <label className='text-sm font-medium text-gray-800' >Platform</label>
          <ChevronDown className={`${expandedSections.platform ? 'rotate-180' : ''} size-4 transition-transform `}/>
        </button>
          {expandedSections.platform && (
            <div className='flex flex-col gap-2 '>
              {platforms.map((platform)=>(
                <label key={platform.value} className='flex items-center gap-2 text-gray-700 text-sm' >
                  <input type="checkbox" checked={filters.platform?.includes(platform.value) || false}
                  onChange={(e)=>{
                    const checked=e.target.checked;
                    const current=filters.platform || [];
                    const updated=checked ? [...current,platform.value] : current.filter((p)=> p !== platform.value);

                    onFilterChange({
                      ...filters,
                      platform: updated.length > 0 ? updated : null
                    })

                  }}/>
                  <span>{platform.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>


        {/* Price Range */}
        <div>
        <button onClick={()=>toggleSection('price')} className='flex justify-between items-center w-full mb-3'>
          <label className='text-sm font-medium text-gray-800' >Price Range</label>
          <ChevronDown className={`${expandedSections.price ? 'rotate-180' : ''} size-4 transition-transform `}/>
        </button>
          {expandedSections.price && (
            <div className='space-y-3 '>
              <input type="range" min='0' max='100000' step='100' value={filters.maxPrice}
              onChange={(e)=>onFilterChange({...Filter,maxPrice:parseInt(e.target.value)})}
              className='w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600'  />

              <div className='flex items-center justify-between text-sm text-gray-600'>
                <span>{currency}0</span>
                <span>{currency}{(filters.maxPrice || 1000000).toLocaleString()}</span>
              </div>
              
            </div>
          )}
        </div>

        {/* Followers Range */}

        <div>
        <button onClick={()=>toggleSection('followers')} className='flex justify-between items-center w-full mb-3'>
          <label className='text-sm font-medium text-gray-800' >Followers Range</label>
          <ChevronDown className={`${expandedSections.followers ? 'rotate-180' : ''} size-4 transition-transform `}/>
        </button>
          {expandedSections.followers && (
           <select value={filters.minFollowers?.toString()||"0"}
            onChange={(e)=>onFilterChange({...filters,minFollowers:parseInt(e.target.value)||0})}
            className='w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700 outline-indigo-500'>
            <option value="">Any amount</option>
            <option value="1000">1K+</option>
            <option value="10000">10K+</option>
            <option value="50000">50K+</option>
            <option value="100000">100K+</option>
            <option value="100000">1M+</option>
          </select> 
          )}
        </div>

        {/* Niche */}

         <div>
        <button onClick={()=>toggleSection('niche')} className='flex justify-between items-center w-full mb-3'>
          <label className='text-sm font-medium text-gray-800' >Niche</label>
          <ChevronDown className={`${expandedSections.niche ? 'rotate-180' : ''} size-4 transition-transform `}/>
        </button>
          {expandedSections.niche && (
           <select value={filters.niche||""}
            onChange={(e)=>onFilterChange({...filters,niche:e.target.value||null})}
            className='w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-700 outline-indigo-500'>
            <option value="">All niches</option>
            {niches.map((niche)=>(
              <option key={niche.value} value={niche.value}>{niche.label}</option>
            ))}
          </select> 
          )}
        </div>

        {/* Status */}

        <div>
          <button onClick={()=>toggleSection('status')} className='flex justify-between items-center w-full mb-3'>
           <label className='text-sm font-medium text-gray-800' >Account Status</label>
            <ChevronDown className={`${expandedSections.status ? 'rotate-180' : ''} size-4 transition-transform `}/>
          </button>
          {expandedSections.status && (
            <div className=' space-y-3' >
              <label className='flex items-center space-x-2 cursor-pointer'>
              <input type="checkbox" checked={filters.verified || false} onChange={(e)=>onFilterChange({...filters,verified:e.target.checked})} />
              <span className='text-sm text-gray-700'>Verified Account Only</span>
            </label>

            <label className='flex items-center space-x-2 cursor-pointer'>
              <input type="checkbox" checked={filters.monetized || false} onChange={(e)=>onFilterChange({...filters,monetized:e.target.checked})} />
              <span className='text-sm text-gray-700'>Monetized Account Only</span>
            </label>
            </div>
          )}
        </div>

      
      </div>
    </div>
  )
}

export default FilterSidebar