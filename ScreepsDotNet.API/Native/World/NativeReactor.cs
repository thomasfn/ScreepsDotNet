using ScreepsDotNet.Interop;
using ScreepsDotNet.API.World;

namespace ScreepsDotNet.Native.World
{
    [System.Runtime.Versioning.SupportedOSPlatform("wasi")]
    internal partial class NativeReactor : NativeRoomObjectWithId, IReactor
    {
        private readonly NativeStore store;

        private bool? myCache;
        private string? ownerUsernameCache;
        private int? continuousWorkCache;

        public bool My => CachePerTick(ref myCache) ??= (ProxyObject.TryGetPropertyAsBoolean(Names.My) ?? false);

        public OwnerInfo? Owner
        {
            get
            {
                CachePerTick(ref ownerUsernameCache) ??= GetOwnerUsername();
                return ownerUsernameCache != null ? new OwnerInfo(ownerUsernameCache) : null;
            }
        }

        public IStore Store => store;

        public int ContinuousWork => CachePerTick(ref continuousWorkCache) ??= ProxyObject.GetPropertyAsInt32(Names.ContinuousWork);

        public NativeReactor(INativeRoot nativeRoot, JSObject proxyObject)
            : base(nativeRoot, proxyObject)
        {
            store = new NativeStore(nativeRoot, proxyObject);
            store.OnRequestNewProxyObject += Store_OnRequestNewProxyObject;
        }

        private void Store_OnRequestNewProxyObject()
        {
            TouchProxyObject();
        }

        protected override void ClearNativeCache()
        {
            base.ClearNativeCache();
            store.ClearNativeCache();
            myCache = null;
            ownerUsernameCache = null;
            continuousWorkCache = null;
        }

        protected override void OnGetNewProxyObject(JSObject newProxyObject)
        {
            base.OnGetNewProxyObject(newProxyObject);
            store.ProxyObject = newProxyObject;
        }

        protected override void OnRenewProxyObject()
        {
            base.OnRenewProxyObject();
            store.RenewProxyObject();
        }

        private string? GetOwnerUsername()
        {
            using var ownerObj = ProxyObject.GetPropertyAsJSObject(Names.Owner);
            if (ownerObj == null) { return null; }
            return ownerObj.GetPropertyAsString(Names.Username);
        }

        public override string ToString()
            => $"Reactor[{Id}]";

    }
}
