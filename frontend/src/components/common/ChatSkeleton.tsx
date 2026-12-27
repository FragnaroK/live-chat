const ChatSkeleton = () => (
	<div className='flex relative flex-col w-full h-screen z-10'>
		<div className='overflow-hidden p-2 h-full w-full relative bg-base-100'>
			<div className='skeleton h-10 w-2/3 mb-10 '></div>
			<div className='skeleton h-10 w-1/2 mb-10 relative left-full -translate-x-full'></div>
			<div className='skeleton h-10 w-3/4 mb-10 '></div>
			<div className='skeleton h-10 w-1/3 mb-10 relative left-full -translate-x-full'></div>
			<div className='skeleton h-10 w-2/5 mb-10 '></div>
			<div className='skeleton h-10 w-2/3 mb-10 relative left-full -translate-x-full'></div>
			<div className='skeleton h-10 w-1/2 mb-10 '></div>
			<div className='skeleton h-10 w-3/4 mb-10 relative left-full -translate-x-full'></div>
			<div className='skeleton h-10 w-1/3 mb-10 relative left-full -translate-x-full'></div>
			<div className='skeleton h-10 w-2/5 mb-10 '></div>
			<div className='skeleton h-10 w-2/3 mb-10 relative left-full -translate-x-full'></div>
			<div className='skeleton h-10 w-1/2 mb-10 '></div>
			<div className='skeleton h-10 w-2/3 mb-10 '></div>
			<div className='skeleton h-10 w-1/2 mb-10 relative left-full -translate-x-full'></div>
			<div className='skeleton h-10 w-3/4 mb-10 '></div>
		</div>
	</div>
)

export default ChatSkeleton;