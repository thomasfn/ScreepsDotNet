namespace ScreepsDotNet.API.World
{
    /// <summary>
    /// Thorium reactor.
    /// </summary>
    public interface IReactor : IRoomObject, IWithId, IWithStore
    {
        /// <summary>
        /// Ticks of continuous work of this reactor.
        /// </summary>
        int ContinuousWork { get; }

        /// <summary>
        /// Whether you control this reactor.
        /// </summary>
        bool My { get; }

        /// <summary>
        /// An object with the reactor’s owner info.
        /// </summary>
        OwnerInfo? Owner { get; }
    }
}
