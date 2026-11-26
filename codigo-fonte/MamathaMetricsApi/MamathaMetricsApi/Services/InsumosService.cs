using Microsoft.Extensions.Options;
using MongoDB.Driver;
using MamathaMetricsApi.Models;

namespace MamathaMetricsApi.Services;

public class InsumosService
{
    private readonly IMongoCollection<InsumoDto> _insumosCollection;
    public InsumosService(IOptions<MamathaMetricsDatabaseSettings> mamathaMetricsDatabaseSettings)
    {
        var mongoClient = new MongoClient(mamathaMetricsDatabaseSettings.Value.ConnectionString);
        var mongoDatabase = mongoClient.GetDatabase(mamathaMetricsDatabaseSettings.Value.DatabaseName);
        _insumosCollection = mongoDatabase.GetCollection<InsumoDto>(mamathaMetricsDatabaseSettings.Value.InsumosCollectionName);
    }
    public async Task<List<InsumoDto>> GetAsync() =>
        await _insumosCollection.Find(_ => true).ToListAsync();
    public async Task<InsumoDto?> GetAsync(string id) =>
        await _insumosCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
    public async Task CreateAsync(InsumoDto newInsumo) =>
        await _insumosCollection.InsertOneAsync(newInsumo);
    public async Task UpdateAsync(string id, InsumoDto updatedInsumo) =>
        await _insumosCollection.ReplaceOneAsync(x => x.Id == id, updatedInsumo);
    public async Task RemoveAsync(string id) =>
        await _insumosCollection.DeleteOneAsync(x => x.Id == id);

}
